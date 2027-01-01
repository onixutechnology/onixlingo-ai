from fastapi import APIRouter, Depends, HTTPException, status, Query
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import func, or_, case # 🔥 IMPORTANTE: Necesario para sumar el XP en el ranking
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone, timedelta
import threading
import time

# --- IMPORTS DE INFRAESTRUCTURA ---
from app.database import get_db
from app.db import models 
from app.api import deps 

# --- IMPORTS DE SCHEMAS (DTOs) ---
from app.schemas.titanium import ProgressUpdate, ProgressRead, DashboardMap

# --- IMPORTS DE LÓGICA DE NEGOCIO ---
from app.services import progress_service

router = APIRouter()

_LEADERBOARD_CACHE_TTL_SEC = 30.0
_leaderboard_cache_lock = threading.Lock()
_leaderboard_cache: Dict[str, tuple[float, List[Dict[str, Any]]]] = {}


def _progress_xp(progress: models.Progress) -> int:
    if progress.lesson_type == "vocab" and progress.status == "completed":
        diff = (getattr(progress, "difficulty_completed", None) or "easy").lower()
        if diff == "pro":
            return 150
        if diff == "medium":
            return 100
        return 50
    return int(progress.score or 0)


def _invalidate_leaderboard_cache() -> None:
    with _leaderboard_cache_lock:
        _leaderboard_cache.clear()


def _format_leaderboard_slice(ranked_rows: List[Dict[str, Any]], current_user_id: int, limit: int, builder) -> List[Dict[str, Any]]:
    leaderboard_data = []
    me_entry = None
    for idx, item in enumerate(ranked_rows):
        is_me = item["user_id"] == current_user_id
        entry = builder(idx + 1, item, is_me)
        if idx < limit:
            leaderboard_data.append(entry)
        if is_me:
            me_entry = entry

    if me_entry and not any(u["isMe"] for u in leaderboard_data):
        leaderboard_data.append(me_entry)
    return leaderboard_data

# ==============================================================================
# 1. GUARDAR PROGRESO Y DESBLOQUEAR (El corazón del sistema)
# ==============================================================================
@router.post("/complete", response_model=ProgressRead)
def complete_lesson(
    *,
    db: Session = Depends(get_db),
    data: ProgressUpdate,
    current_user: models.User = Depends(deps.get_current_active_user)
):
    """
    Recibe el avance del Frontend, calcula el score, guarda en DB
    y ejecuta la lógica para DESBLOQUEAR la siguiente lección.
    """
    try:
        safe_score = max(0, min(int(data.score or 0), 100))
        # Delegamos la lógica compleja al servicio
        progress = progress_service.update_lesson_progress(
            db=db,
            user_id=current_user.id,
            lesson_id=data.lesson_id,
            score=safe_score,
            steps_completed=data.current_step,
            total_steps=data.total_steps, 
            lesson_type=data.lesson_type,
            difficulty_completed=data.difficulty_completed,
            language=getattr(data, 'language', 'en') or 'en',
            user_timezone=getattr(data, 'user_timezone', 'UTC')
        )
        _invalidate_leaderboard_cache()
        return progress
    except Exception as e:
        print(f"❌ Error en complete_lesson: {str(e)}") 
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
            detail="No se pudo guardar el progreso."
        )

# ==============================================================================
# 2. MAPA DE AVANCE (Para pintar los candados en el Dashboard)
# ==============================================================================
@router.get("/map", response_model=DashboardMap)
def get_dashboard_map(
    *,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user)
):
    """
    Devuelve TODO el progreso del usuario organizado por bloques.
    """
    all_progress = db.query(models.Progress).filter(
        models.Progress.user_id == current_user.id
    ).all()

    standard_list = [p for p in all_progress if p.lesson_type == "standard"]
    pro_list = [p for p in all_progress if p.lesson_type == "pro"]
    vocab_list = [p for p in all_progress if p.lesson_type == "vocab"]

    chess_xp = db.query(func.sum(models.ChessProgress.earned_xp)).filter(
        models.ChessProgress.user_id == current_user.id
    ).scalar() or 0

    total_xp = sum(_progress_xp(p) for p in all_progress) + chess_xp

    return DashboardMap(
        standard=standard_list,
        pro=pro_list,
        vocab=vocab_list,
        total_xp=total_xp
    )

# ==============================================================================
# 3. ANALYTICS & RADAR (Estadísticas del Usuario)
# ==============================================================================
@router.get("/stats", response_model=Dict[str, Any])
def get_user_stats(
    *,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user)
):
    """
    Genera las métricas para el perfil, el gráfico de radar y el estado PRO.
    """
    raw_progress = db.query(models.Progress).filter(models.Progress.user_id == current_user.id).all()
    
    completed_lessons = [p for p in raw_progress if p.status == 'completed']
    modules_count = len(completed_lessons)
    standard_completed_count = len([p for p in completed_lessons if p.lesson_type == 'standard'])
    
    # Calcular precisión y fluidez real basada en las lecciones completadas
    if completed_lessons:
        avg_accuracy = sum(p.score for p in completed_lessons) // len(completed_lessons)
        avg_accuracy = min(100, max(0, avg_accuracy))
        avg_fluency = min(100, max(0, int(avg_accuracy * 0.95)))
    else:
        avg_accuracy = 0
        avg_fluency = 0

    skills = {"Speaking": 0, "Writing": 0, "Listening": 0, "Reading": 0, "Grammar": 0, "Vocabulary": 0}
    
    for p in raw_progress:
        if p.status != 'completed':
            continue
        lid = p.lesson_id.lower()
        impact = p.stars * 5 
        
        if "speak" in lid: 
            skills["Speaking"] += impact
            skills["Listening"] += (impact // 2)
        elif "write" in lid: 
            skills["Writing"] += impact
            skills["Grammar"] += (impact // 2)
        elif "listen" in lid: 
            skills["Listening"] += impact
        elif "read" in lid: 
            skills["Reading"] += impact
            skills["Vocabulary"] += (impact // 2)
        elif "voc" in lid: 
            skills["Vocabulary"] += impact
        else: 
            skills["Grammar"] += (impact // 3)
            skills["Vocabulary"] += (impact // 3)

    radar_data = [{"subject": k, "A": min(v, 100), "fullMark": 100} for k, v in skills.items()]

    # Contar usuarios premium en vivo (excluye admin, jeicomorales1, cuentas de prueba y registrados gratis con códigos)
    premium_count = db.query(models.User).filter(
        (models.User.is_pro == True) | (models.User.tier == "titanium") | (models.User.tier == "pro") | (models.User.tier == "executive"),
        models.User.role != "admin",
        models.User.paddle_subscription_id != None
    ).count()

    chess_xp = db.query(func.sum(models.ChessProgress.earned_xp)).filter(
        models.ChessProgress.user_id == current_user.id
    ).scalar() or 0
    total_xp = sum(_progress_xp(p) for p in raw_progress) + chess_xp

    # Obtener historial real de XP
    recent_prog = db.query(models.Progress).filter(
        models.Progress.user_id == current_user.id,
        models.Progress.status == 'completed',
        models.Progress.score > 0
    ).order_by(models.Progress.updated_at.desc()).limit(15).all()

    xp_history = []
    for rp in recent_prog:
        xp_history.append({
            "amount": _progress_xp(rp),
            "module": rp.lesson_id.replace("_", " ").title(),
            "date": rp.updated_at.isoformat() if rp.updated_at else None
        })

    level_data = _level_details(total_xp)
    trophy_telemetry = _compute_trophy_telemetry(db, current_user, raw_progress)

    return {
        "username": current_user.username,
        "level_label": _calculate_label(modules_count),
        "level": level_data["level"],
        "level_details": level_data,
        "total_xp": total_xp,
        "streak_days": current_user.streak_days or 0, 
        "last_activity_at": current_user.last_activity_at.isoformat() if current_user.last_activity_at else None,
        "xp_history": xp_history,
        "completed_modules": modules_count,
        "global_progress": round(min((standard_completed_count / 900) * 100, 100), 1),
        "skills_radar": radar_data,
        "is_pro": current_user.is_pro,
        "tier": (current_user.tier or "free").lower(),
        "eloquence_points": current_user.eloquence_points or 0,
        "chess_elo": current_user.chess_elo if current_user.chess_elo is not None else 1200,
        "chess_tactical_elo": current_user.chess_tactical_elo if current_user.chess_tactical_elo is not None else 800,
        "country_code": (current_user.country_code or "MX").upper(),
        "achievements": trophy_telemetry["events"],
        "trophy_telemetry": trophy_telemetry,
        "premium_users_count": premium_count,
        "total_tickets": sum(p.tickets_earned for p in raw_progress if p.tickets_earned),
        "accuracy": avg_accuracy,
        "fluency_score": avg_fluency
    }


def _to_naive_utc(dt: Optional[datetime]) -> Optional[datetime]:
    if not dt:
        return None
    if dt.tzinfo is not None:
        return dt.astimezone(timezone.utc).replace(tzinfo=None)
    return dt


def _max_consecutive_dates(date_strs: List[str]) -> int:
    if not date_strs:
        return 0
    days = sorted({datetime.strptime(d, "%Y-%m-%d").date() for d in date_strs})
    best = 1
    cur = 1
    for i in range(1, len(days)):
        if (days[i] - days[i - 1]).days == 1:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 1
    return best


def _compute_trophy_telemetry(
    db: Session,
    current_user: models.User,
    raw_progress: List[models.Progress],
) -> Dict[str, Any]:
    """Calcula telemetría real para los 1,000 trofeos a partir de datos reales en DB."""
    progress_service.record_login_day(db, current_user.id, commit=True)

    ach_rows = db.query(models.UserAchievement.achievement_code).filter(
        models.UserAchievement.user_id == current_user.id
    ).all()
    events = [r[0] for r in ach_rows if r and r[0]]
    events_set = set(events)

    login_dates = {
        e.split(":", 1)[1]
        for e in events
        if e.startswith("LOGIN_DAY:") and len(e.split(":", 1)[1]) == 10
    }

    completed = [p for p in raw_progress if p.status == "completed"]
    completed_sorted = sorted(
        completed,
        key=lambda p: _to_naive_utc(p.updated_at) or datetime.min,
    )

    day_lessons: Dict[str, int] = {}
    day_xp: Dict[str, int] = {}
    week_lessons: Dict[str, int] = {}
    week_xp: Dict[str, int] = {}
    week_scores: Dict[str, List[int]] = {}
    week_days: Dict[str, set] = {}
    weekend_lessons: Dict[str, int] = {}
    early_days: List[str] = []
    late_days: List[str] = []
    early_count = 0
    late_22_count = 0
    late_23_count = 0

    three_star_count = 0
    cur_3star = 0
    max_3star = 0
    cur_2star = 0
    max_2star = 0
    perfect_count = 0
    cur_perfect = 0
    max_perfect = 0

    lang_perfect = {"en": 0, "fr": 0, "zh": 0, "pro": 0, "vocab": 0}
    lang_cur_perfect = {"en": 0, "fr": 0, "zh": 0, "pro": 0, "vocab": 0}
    lang_max_perfect = {"en": 0, "fr": 0, "zh": 0, "pro": 0, "vocab": 0}

    created_utc = _to_naive_utc(current_user.created_at) or datetime.utcnow()
    first_day_lessons = 0
    first_week_lessons = 0
    first_month_lessons = 0

    for p in completed_sorted:
        dt = _to_naive_utc(p.updated_at)
        stars = int(p.stars or 0)
        score = int(p.score or 0)
        lid = (p.lesson_id or "").lower()
        ltype = (p.lesson_type or "").lower()
        plang = (p.language or "en").lower()

        if ltype == "pro" or lid.startswith("pro-") or lid.startswith("exec-"):
            grp = "pro"
        elif ltype == "vocab":
            grp = "vocab"
        elif plang == "fr" or lid.startswith("fr-"):
            grp = "fr"
        elif plang == "zh" or lid.startswith("zh-"):
            grp = "zh"
        else:
            grp = "en"

        if stars >= 3:
            three_star_count += 1
            cur_3star += 1
            max_3star = max(max_3star, cur_3star)
        else:
            cur_3star = 0

        if stars >= 2:
            cur_2star += 1
            max_2star = max(max_2star, cur_2star)
        else:
            cur_2star = 0

        if score >= 100:
            perfect_count += 1
            cur_perfect += 1
            max_perfect = max(max_perfect, cur_perfect)
            lang_perfect[grp] += 1
            lang_cur_perfect[grp] += 1
            lang_max_perfect[grp] = max(lang_max_perfect[grp], lang_cur_perfect[grp])
        else:
            cur_perfect = 0
            lang_cur_perfect[grp] = 0

        if dt:
            d_str = dt.strftime("%Y-%m-%d")
            login_dates.add(d_str)
            day_lessons[d_str] = day_lessons.get(d_str, 0) + 1
            day_xp[d_str] = day_xp.get(d_str, 0) + score

            iso = dt.isocalendar()
            w_key = f"{iso[0]}-W{iso[1]:02d}"
            week_lessons[w_key] = week_lessons.get(w_key, 0) + 1
            week_xp[w_key] = week_xp.get(w_key, 0) + score
            week_scores.setdefault(w_key, []).append(score)
            week_days.setdefault(w_key, set()).add(iso[2])

            if dt.weekday() in (5, 6):
                weekend_lessons[w_key] = weekend_lessons.get(w_key, 0) + 1
            if dt.hour < 7:
                early_count += 1
                early_days.append(d_str)
            if dt.hour >= 22:
                late_22_count += 1
                late_days.append(d_str)
            if dt.hour >= 23:
                late_23_count += 1

            delta_days = (dt - created_utc).total_seconds() / 86400.0
            if delta_days <= 1.0:
                first_day_lessons += 1
            if delta_days <= 7.0:
                first_week_lessons += 1
            if delta_days <= 30.0:
                first_month_lessons += 1

    # Simuladores completados reales (ExamAttempt)
    exam_rows = db.query(models.ExamAttempt).filter(
        models.ExamAttempt.user_id == current_user.id,
        models.ExamAttempt.status == "completed",
    ).all()
    exam_attempts = []
    for ex in exam_rows:
        st = _to_naive_utc(ex.started_at)
        fin = _to_naive_utc(ex.finished_at) or st
        dur = int((fin - st).total_seconds()) if (st and fin) else 0
        if fin:
            d_str = fin.strftime("%Y-%m-%d")
            login_dates.add(d_str)
        exam_attempts.append({
            "exam_id": ex.exam_id,
            "score": int(ex.score or 0),
            "duration_seconds": max(0, dur),
            "time_limit_seconds": int(ex.time_limit_seconds or 7200),
            "hour": fin.hour if fin else 12,
            "day": fin.strftime("%Y-%m-%d") if fin else "",
        })

    # Ajedrez real (ChessProgress + ChessMatch)
    chess_prog_rows = db.query(models.ChessProgress).filter(
        models.ChessProgress.user_id == current_user.id,
        models.ChessProgress.status == "completed",
    ).all()
    chess_lessons_ids = [cp.lesson_id for cp in chess_prog_rows]
    for cp in chess_prog_rows:
        cdt = _to_naive_utc(cp.completed_at)
        if cdt:
            cd_str = cdt.strftime("%Y-%m-%d")
            login_dates.add(cd_str)
            day_xp[cd_str] = day_xp.get(cd_str, 0) + int(cp.earned_xp or 0)
            iso = cdt.isocalendar()
            w_key = f"{iso[0]}-W{iso[1]:02d}"
            week_xp[w_key] = week_xp.get(w_key, 0) + int(cp.earned_xp or 0)

    pvp_matches = db.query(models.ChessMatch).filter(
        or_(
            models.ChessMatch.white_player_id == current_user.id,
            models.ChessMatch.black_player_id == current_user.id,
        ),
        models.ChessMatch.status.in_(["completed", "draw"]),
    ).order_by(models.ChessMatch.created_at.asc()).all()

    pvp_played = len(pvp_matches)
    pvp_wins = 0
    pvp_draws = 0
    pvp_cur_streak = 0
    pvp_max_streak = 0
    blitz_games = 0
    bullet_games = 0
    for m in pvp_matches:
        if m.winner_id == current_user.id:
            pvp_wins += 1
            pvp_cur_streak += 1
            pvp_max_streak = max(pvp_max_streak, pvp_cur_streak)
        else:
            pvp_cur_streak = 0
        if m.status == "draw":
            pvp_draws += 1
        wt = int(m.white_time_ms or 600000)
        if wt <= 60000:
            bullet_games += 1
        elif wt <= 300000:
            blitz_games += 1

    chess_elo = int(current_user.chess_elo if current_user.chess_elo is not None else 1200)
    chess_tactical_elo = int(current_user.chess_tactical_elo if current_user.chess_tactical_elo is not None else 800)
    has_ai_chess = ("CHESS_AI_PLAYED" in events_set) or any(e.startswith("CHESS_AI_WIN:") for e in events_set)
    chess_has_activity = bool(
        chess_lessons_ids
        or pvp_played > 0
        or has_ai_chess
        or (chess_elo != 1200)
        or (chess_tactical_elo != 800)
    )

    speech_logs_count = db.query(models.SpeechPracticeLog.id).filter(
        models.SpeechPracticeLog.user_id == current_user.id
    ).count()
    ai_logs_count = db.query(models.AIPracticeLog.id).filter(
        models.AIPracticeLog.user_id == current_user.id
    ).count()
    referral_count = db.query(models.Referral.id).filter(
        models.Referral.referrer_id == current_user.id
    ).count()

    my_eloq = int(current_user.eloquence_points or 0)
    my_country = (current_user.country_code or "MX").upper()
    my_global_rank = 1 + db.query(models.User.id).filter(
        models.User.is_active == True,
        models.User.role != "bot",
        or_(
            func.coalesce(models.User.eloquence_points, 0) > my_eloq,
            (func.coalesce(models.User.eloquence_points, 0) == my_eloq) & (models.User.id < current_user.id),
        ),
    ).count()
    my_country_rank = 1 + db.query(models.User.id).filter(
        models.User.is_active == True,
        models.User.role != "bot",
        models.User.country_code == my_country,
        or_(
            func.coalesce(models.User.eloquence_points, 0) > my_eloq,
            (func.coalesce(models.User.eloquence_points, 0) == my_eloq) & (models.User.id < current_user.id),
        ),
    ).count()

    active_months = {d[:7] for d in login_dates if len(d) >= 7}
    max_weekly_acc = max(
        (sum(sc) / len(sc) for sc in week_scores.values() if len(sc) >= 3),
        default=0.0,
    )
    perfect_weeks_count = sum(1 for days_set in week_days.values() if len(days_set) >= 7)

    return {
        "has_logged_in": True,
        "login_days_count": max(1, len(login_dates)),
        "active_months_count": max(1, len(active_months)),
        "first_day_lessons": first_day_lessons,
        "first_week_lessons": first_week_lessons,
        "first_month_lessons": first_month_lessons,
        "max_lessons_single_day": max(day_lessons.values(), default=0),
        "max_lessons_weekend": max(weekend_lessons.values(), default=0),
        "early_morning_count": early_count,
        "early_morning_streak": _max_consecutive_dates(early_days),
        "late_night_count": late_22_count,
        "late_night_after_11_count": late_23_count,
        "late_night_streak": _max_consecutive_dates(late_days),
        "three_star_count": three_star_count,
        "max_consecutive_three_stars": max_3star,
        "max_consecutive_two_stars": max_2star,
        "perfect_score_count": perfect_count,
        "max_consecutive_perfect_scores": max_perfect,
        "perfect_by_group": {
            k: {"count": lang_perfect[k], "max_streak": lang_max_perfect[k]}
            for k in lang_perfect
        },
        "max_daily_xp": max(day_xp.values(), default=0),
        "max_weekly_xp": max(week_xp.values(), default=0),
        "max_weekly_accuracy": round(max_weekly_acc, 1),
        "perfect_weeks_count": perfect_weeks_count,
        "exam_attempts": exam_attempts,
        "chess": {
            "has_activity": chess_has_activity,
            "elo": chess_elo,
            "tactical_elo": chess_tactical_elo,
            "lessons_completed": chess_lessons_ids,
            "lessons_count": len(chess_lessons_ids),
            "pvp_played": pvp_played,
            "pvp_wins": pvp_wins,
            "pvp_draws": pvp_draws,
            "pvp_max_win_streak": pvp_max_streak,
            "blitz_games": blitz_games,
            "bullet_games": bullet_games,
        },
        "speech_logs_count": speech_logs_count,
        "ai_logs_count": ai_logs_count,
        "referral_count": referral_count,
        "eloquence_points": my_eloq,
        "country_code": my_country,
        "my_global_rank": my_global_rank,
        "my_country_rank": my_country_rank,
        "events": events,
    }


class TrackEventRequest(BaseModel):
    event: str
    increment: bool = False


ALLOWED_TRACK_EVENT_PREFIXES = (
    "FIRST_LOGIN",
    "DIAGNOSTIC_DONE",
    "PRO_VISITED",
    "COMMAND_CENTER_VISITED",
    "CHESS_AI_PLAYED",
    "CHESS_AI_WIN:",
    "CHESS_CHECK_GIVEN",
    "CHESS_QUEEN_SAFE_WIN",
    "CHESS_FAST_WIN_15",
    "CHESS_FAST_WIN_10",
    "B2B_SESSION",
    "B2B_WIN",
    "BOARDROOM_SESSION",
    "READING_STUDIO_SESSION",
    "SPEECH_CALIBRATION_DONE",
    "SPEECH_SESSION",
)


@router.post("/track-event", response_model=Dict[str, Any])
def track_trophy_event(
    payload: TrackEventRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user),
):
    """Registra eventos verificados de actividad del usuario en UserAchievement."""
    ev = (payload.event or "").strip().upper()
    if not ev or not any(ev == p or ev.startswith(p) for p in ALLOWED_TRACK_EVENT_PREFIXES):
        raise HTTPException(status_code=400, detail="Evento no permitido.")

    if payload.increment:
        existing_cnt = db.query(models.UserAchievement.id).filter(
            models.UserAchievement.user_id == current_user.id,
            or_(
                models.UserAchievement.achievement_code == ev,
                models.UserAchievement.achievement_code.like(f"{ev}#%"),
            ),
        ).count()
        code = f"{ev}#{existing_cnt + 1}"
        progress_service.record_user_event(db, current_user.id, code, commit=True)
        return {"recorded": True, "code": code, "count": existing_cnt + 1}

    created = progress_service.record_user_event(db, current_user.id, ev, commit=True)
    return {"recorded": created, "code": ev}

@router.get("/eloquence-leaderboard")
def get_eloquence_leaderboard(
    country: str = None,
    db: Session = Depends(get_db)
):
    """Retorna el ranking global o filtrado por país con métricas reales"""
    query = db.query(models.User).filter(
        models.User.is_active == True,
        models.User.role != "bot"
    )

    if country and country != "all":
        query = query.filter(models.User.country_code == country.upper())

    total_users = query.count()
    avg_eloquence = db.query(func.avg(func.coalesce(models.User.eloquence_points, 0))).filter(
        models.User.is_active == True,
        models.User.role != "bot"
    )
    if country and country != "all":
        avg_eloquence = avg_eloquence.filter(models.User.country_code == country.upper())

    avg_val = avg_eloquence.scalar() or 0

    top_users = (
        query.order_by(
            func.coalesce(models.User.eloquence_points, 0).desc(),
            models.User.id.asc()
        )
        .limit(25)
        .all()
    )

    top_ids = [u.id for u in top_users]
    completed_map = {}
    if top_ids:
        completed_rows = (
            db.query(models.Progress.user_id, func.count(models.Progress.id))
            .filter(
                models.Progress.user_id.in_(top_ids),
                models.Progress.status == "completed"
            )
            .group_by(models.Progress.user_id)
            .all()
        )
        completed_map = {uid: int(cnt or 0) for uid, cnt in completed_rows}

    leaderboard = []
    for idx, user in enumerate(top_users):
        display_name = f"{user.username[0].upper()}." if user.username else "U."
        leaderboard.append({
            "rank": idx + 1,
            "username": display_name,
            "country_code": user.country_code or "MX",
            "eloquence_points": user.eloquence_points or 0,
            "streak_days": user.streak_days or 0,
            "completed_lessons": completed_map.get(user.id, 0),
            "is_pro": bool(user.is_pro or (user.tier or "").lower() in ("titanium", "executive", "pro"))
        })

    return {
        "leaderboard": leaderboard,
        "stats": {
            "total_active_users": total_users,
            "avg_eloquence": round(float(avg_val), 1)
        }
    }

def _calculate_label(count: int) -> str:
    if count < 5: return "A1 - Beginner"
    if count < 15: return "A2 - Elementary"
    if count < 30: return "B1 - Intermediate"
    if count < 45: return "B2 - Upper Intermediate"
    return "C1 - Advanced"

def _calculate_level(xp: int) -> int:
    if xp < 100: return 1
    if xp < 500: return 2
    if xp < 1000: return 3
    excess = xp - 1000
    return 4 + (excess // 2000)

def _level_details(xp: int):
    level = _calculate_level(xp)
    if level == 1:
        current_base = 0
        next_base = 100
    elif level == 2:
        current_base = 100
        next_base = 500
    elif level == 3:
        current_base = 500
        next_base = 1000
    else:
        current_base = 1000 + ((level - 4) * 2000)
        next_base = current_base + 2000
    
    xp_in_level = xp - current_base
    total_for_level = next_base - current_base
    progress_percent = int((xp_in_level / total_for_level) * 100) if total_for_level > 0 else 0
    xp_to_next = next_base - xp
    
    return {
        "level": level,
        "xp_to_next": xp_to_next,
        "progress_percent": progress_percent,
        "next_level": level + 1,
        "current_base": current_base,
        "next_base": next_base
    }



# ==============================================================================
# 🔥 NUEVO: 4. GLOBAL LEADERBOARD (Ranking Ejecutivo)
# ==============================================================================
@router.get("/leaderboard")
def get_global_leaderboard(
    limit: int = 5,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user)
):
    """
    Obtiene a los usuarios activos con mayor XP acumulada con agregación real en BD.
    """
    try:
        now_ts = time.monotonic()
        with _leaderboard_cache_lock:
            cached = _leaderboard_cache.get("global")
        if cached and (now_ts - cached[0]) < _LEADERBOARD_CACHE_TTL_SEC:
            leaderboard_list = cached[1]
        else:
            users_query = (
                db.query(models.User.id, models.User.username, models.User.tier)
                .filter(models.User.is_active == True, models.User.role != "bot")
                .all()
            )

            xp_expr = case(
                (
                    (models.Progress.lesson_type == "vocab") & (models.Progress.status == "completed"),
                    case(
                        (func.lower(func.coalesce(models.Progress.difficulty_completed, "easy")) == "pro", 150),
                        (func.lower(func.coalesce(models.Progress.difficulty_completed, "easy")) == "medium", 100),
                        else_=50,
                    ),
                ),
                else_=func.coalesce(models.Progress.score, 0),
            )
            xp_rows = (
                db.query(models.Progress.user_id, func.sum(xp_expr))
                .group_by(models.Progress.user_id)
                .all()
            )
            xp_map = {uid: int(total or 0) for uid, total in xp_rows}

            chess_rows = (
                db.query(models.ChessProgress.user_id, func.sum(models.ChessProgress.earned_xp))
                .group_by(models.ChessProgress.user_id)
                .all()
            )
            chess_map = {uid: int(total or 0) for uid, total in chess_rows}

            leaderboard_list = [
                {
                    "user_id": uid,
                    "username": uname or "Usuario",
                    "tier": (utier or "free").lower(),
                    "xp": xp_map.get(uid, 0) + chess_map.get(uid, 0),
                }
                for uid, uname, utier in users_query
            ]
            leaderboard_list.sort(key=lambda u: (-u["xp"], u["user_id"]))
            with _leaderboard_cache_lock:
                _leaderboard_cache["global"] = (now_ts, leaderboard_list)

        leaderboard_data = _format_leaderboard_slice(
            leaderboard_list,
            current_user.id,
            limit,
            lambda rank, item, is_me: {
                "rank": rank,
                "alias": item["username"],
                "xp": item["xp"],
                "tier": item["tier"],
                "isMe": is_me,
            },
        )
        return {"leaderboard": leaderboard_data}

    except Exception as e:
        print(f"❌ Error generando leaderboard: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al generar las métricas globales."
        )


@router.get("/vocab-leaderboard")
def get_vocab_leaderboard(
    limit: int = 10,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user)
):
    """
    Ranking real de vocabulario basado en lecciones de vocabulario completadas (50 parejas/lección).
    """
    try:
        now_ts = time.monotonic()
        with _leaderboard_cache_lock:
            cached = _leaderboard_cache.get("vocab")
        if cached and (now_ts - cached[0]) < _LEADERBOARD_CACHE_TTL_SEC:
            ranked = cached[1]
        else:
            users_query = (
                db.query(models.User.id, models.User.username, models.User.tier)
                .filter(models.User.is_active == True, models.User.role != "bot")
                .all()
            )

            vocab_rows = (
                db.query(models.Progress.user_id, func.count(models.Progress.id))
                .filter(
                    models.Progress.lesson_type == "vocab",
                    models.Progress.status == "completed",
                )
                .group_by(models.Progress.user_id)
                .all()
            )
            vocab_map = {uid: int(cnt or 0) for uid, cnt in vocab_rows}

            ranked = [
                {
                    "user_id": uid,
                    "username": uname or "Usuario",
                    "tier": (utier or "free").lower(),
                    "completed_vocab": vocab_map.get(uid, 0),
                    "pairs": vocab_map.get(uid, 0) * 50,
                }
                for uid, uname, utier in users_query
            ]
            ranked.sort(key=lambda u: (-u["pairs"], u["user_id"]))
            with _leaderboard_cache_lock:
                _leaderboard_cache["vocab"] = (now_ts, ranked)

        leaderboard_data = _format_leaderboard_slice(
            ranked,
            current_user.id,
            limit,
            lambda rank, item, is_me: {
                "rank": rank,
                "alias": item["username"],
                "completed_vocab": item["completed_vocab"],
                "pairs": item["pairs"],
                "tier": item["tier"],
                "isMe": is_me,
            },
        )
        return {"leaderboard": leaderboard_data}
    except Exception as e:
        print(f"❌ Error generando vocab leaderboard: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error al generar el ranking de vocabulario."
        )

# ==============================================================================
# 5. DEBUG / ADMIN (Solo para desarrollo)
# ==============================================================================
@router.post("/debug/unlock-all/{username}")
def unlock_all_levels(
    username: str,
    db: Session = Depends(get_db),
    current_admin: models.User = Depends(deps.get_current_admin_user)
):
    """
    Solo desarrollo + administrador.
    """
    from app.config import settings
    if settings.is_production:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Endpoint deshabilitado en producción.")
    return {"msg": f"Niveles desbloqueados para {username} (Simulado)"}


# ==============================================================================
# 🔥 SIMULADORES OFICIALES (TOEIC, TOEFL, IELTS) - CONTROL DE TIEMPO RESISTENTE A LOGOUT
# ==============================================================================

@router.get("/exam/{exam_id}/status", response_model=Dict[str, Any])
def get_exam_status(
    exam_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user)
):
    """
    Obtiene el estado de un simulador activo. Si el tiempo límite ya pasó,
    marca el intento como expirado.
    """
    # 🚨 Protección de nivel Executive
    if (current_user.tier or "").lower() not in ["executive", "titanium"] and (current_user.role or "").lower() != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Los simuladores oficiales de certificación están limitados al plan EXECUTIVE."
        )

    attempt = db.query(models.ExamAttempt).filter(
        models.ExamAttempt.user_id == current_user.id,
        models.ExamAttempt.exam_id == exam_id,
        models.ExamAttempt.status == "active"
    ).first()

    if not attempt:
        return {"status": "none", "remaining_seconds": 0}

    # Calcular tiempo transcurrido
    now = datetime.now(timezone.utc)
    started_at = attempt.started_at
    if started_at.tzinfo is None:
        started_at = started_at.replace(tzinfo=timezone.utc)

    elapsed = (now - started_at).total_seconds()
    remaining = attempt.time_limit_seconds - elapsed

    if remaining <= 0:
        # Expirado
        attempt.status = "expired"
        attempt.finished_at = attempt.started_at + timedelta(seconds=attempt.time_limit_seconds)
        db.commit()
        return {"status": "expired", "remaining_seconds": 0}

    return {
        "status": "active",
        "started_at": attempt.started_at.isoformat(),
        "time_limit_seconds": attempt.time_limit_seconds,
        "remaining_seconds": int(remaining)
    }


@router.post("/exam/{exam_id}/start", response_model=Dict[str, Any])
def start_exam_attempt(
    exam_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user)
):
    """
    Inicia un nuevo intento de simulador para el usuario.
    Si ya hay uno activo y no expirado, lo devuelve.
    """
    # 🚨 Protección de nivel Executive
    if (current_user.tier or "").lower() not in ["executive", "titanium"] and (current_user.role or "").lower() != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Los simuladores oficiales de certificación están limitados al plan EXECUTIVE."
        )

    # Buscar intento activo existente
    attempt = db.query(models.ExamAttempt).filter(
        models.ExamAttempt.user_id == current_user.id,
        models.ExamAttempt.exam_id == exam_id,
        models.ExamAttempt.status == "active"
    ).first()

    now = datetime.now(timezone.utc)

    if attempt:
        started_at = attempt.started_at
        if started_at.tzinfo is None:
            started_at = started_at.replace(tzinfo=timezone.utc)

        elapsed = (now - started_at).total_seconds()
        remaining = attempt.time_limit_seconds - elapsed

        if remaining > 0:
            return {
                "status": "active",
                "started_at": attempt.started_at.isoformat(),
                "time_limit_seconds": attempt.time_limit_seconds,
                "remaining_seconds": int(remaining)
            }
        else:
            # Marcarlo como expirado
            attempt.status = "expired"
            attempt.finished_at = attempt.started_at + timedelta(seconds=attempt.time_limit_seconds)
            db.commit()

    # Definir límites de tiempo por simulador
    limits = {
        "toeic_listening": 2700,  # 45 min
        "toeic_reading": 4500,    # 75 min
        "toeic_mock": 7200,       # 120 min (2h)
        "toefl_mock": 10800,      # 180 min (3h)
        "ielts_mock": 10200       # 170 min (2h 50m)
    }
    exam_base_id = exam_id.lower()
    if "_v" in exam_base_id:
        exam_base_id = exam_base_id.split("_v")[0]
    limit_sec = limits.get(exam_base_id, 7200)

    new_attempt = models.ExamAttempt(
        user_id=current_user.id,
        exam_id=exam_id,
        started_at=datetime.utcnow(),
        time_limit_seconds=limit_sec,
        status="active"
    )
    db.add(new_attempt)
    db.commit()
    db.refresh(new_attempt)

    return {
        "status": "active",
        "started_at": new_attempt.started_at.isoformat(),
        "time_limit_seconds": new_attempt.time_limit_seconds,
        "remaining_seconds": new_attempt.time_limit_seconds
    }


@router.post("/exam/{exam_id}/submit", response_model=Dict[str, Any])
def submit_exam_attempt(
    exam_id: str,
    score: int = Query(0, description="Puntaje obtenido"),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user)
):
    """
    Finaliza un intento de simulador registrando la hora de término
    y calculando la duración del examen.
    """
    attempt = db.query(models.ExamAttempt).filter(
        models.ExamAttempt.user_id == current_user.id,
        models.ExamAttempt.exam_id == exam_id,
        models.ExamAttempt.status == "active"
    ).first()

    now = datetime.now(timezone.utc)

    if not attempt:
        return {"status": "none", "duration_seconds": 0, "msg": "No había un intento activo."}

    started_at = attempt.started_at
    if started_at.tzinfo is None:
        started_at = started_at.replace(tzinfo=timezone.utc)

    duration = (now - started_at).total_seconds()
    
    # Si se pasó del límite de tiempo, la duración oficial se topa al límite
    if duration > attempt.time_limit_seconds:
        duration = attempt.time_limit_seconds

    attempt.status = "completed"
    attempt.finished_at = datetime.utcnow()
    attempt.score = score
    db.commit()

    return {
        "status": "completed",
        "started_at": attempt.started_at.isoformat(),
        "finished_at": attempt.finished_at.isoformat(),
        "duration_seconds": int(duration),
        "score": score
    }