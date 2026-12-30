# backend/app/api/v1/endpoints/chess.py
import asyncio
import chess
import random
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional
from app.api.deps import get_current_active_user
from app.services.chess_catalog import get_lesson_data
from app.services.gemini_service import GeminiService
router = APIRouter()

class ChessMoveRequest(BaseModel):
    fen: str
    move_uci: Optional[str] = None
    difficulty: str = "manager" # principiante, manager, ceo

class ChessMoveResponse(BaseModel):
    fen: str
    move_uci: Optional[str] = None
    is_valid: bool = True
    game_over: bool = False
    result: Optional[str] = None

# --- HEURÍSTICAS DE EVALUACIÓN ---
PIECE_VALUES = {
    chess.PAWN: 10,
    chess.KNIGHT: 30,
    chess.BISHOP: 30,
    chess.ROOK: 50,
    chess.QUEEN: 90,
    chess.KING: 900
}

def evaluate_board(board: chess.Board):
    score = 0
    for sq in chess.SQUARES:
        piece = board.piece_at(sq)
        if piece:
            val = PIECE_VALUES.get(piece.piece_type, 0)
            score += val if piece.color == chess.WHITE else -val
    return score

def minimax(board, depth, alpha, beta, maximizing_player):
    if depth == 0 or board.is_game_over():
        return evaluate_board(board)

    if maximizing_player:
        max_eval = -float('inf')
        for move in board.legal_moves:
            board.push(move)
            eval = minimax(board, depth - 1, alpha, beta, False)
            board.pop()
            max_eval = max(max_eval, eval)
            alpha = max(alpha, eval)
            if beta <= alpha: break
        return max_eval
    else:
        min_eval = float('inf')
        for move in board.legal_moves:
            board.push(move)
            eval = minimax(board, depth - 1, alpha, beta, True)
            board.pop()
            min_eval = min(min_eval, eval)
            beta = min(beta, eval)
            if beta <= alpha: break
        return min_eval

def _ordered_moves(board: chess.Board):
    """Ordena capturas y jaques primero para acelerar la poda alfa-beta."""
    moves = list(board.legal_moves)
    moves.sort(key=lambda m: (board.is_capture(m), board.gives_check(m)), reverse=True)
    return moves

def _minimax_best(board: chess.Board, depth: int):
    legal_moves = _ordered_moves(board)
    if not legal_moves:
        return None
    best_move = None
    best_value = float('inf') if board.turn == chess.BLACK else -float('inf')
    for move in legal_moves:
        board.push(move)
        board_value = minimax(board, depth, -float('inf'), float('inf'), board.turn == chess.WHITE)
        board.pop()
        if board.turn == chess.BLACK:
            if board_value < best_value:
                best_value = board_value
                best_move = move
        else:
            if board_value > best_value:
                best_value = board_value
                best_move = move
    return best_move or legal_moves[0]

def get_engine_move(board: chess.Board, difficulty: str):
    legal_moves = list(board.legal_moves)
    if not legal_moves:
        return None

    diff = (difficulty or "manager").lower()

    if diff == "principiante":
        # 75% exploración libre, 25% capturas simples
        if random.random() > 0.75:
            captures = [m for m in legal_moves if board.is_capture(m)]
            if captures:
                return random.choice(captures)
        return random.choice(legal_moves)

    if diff == "asociado":
        # Prioriza capturas y jaques; resto aleatorio
        captures = [m for m in legal_moves if board.is_capture(m)]
        if captures and random.random() > 0.25:
            return random.choice(captures)
        checks = [m for m in legal_moves if board.gives_check(m)]
        if checks:
            return random.choice(checks)
        return random.choice(legal_moves)

    if diff == "analista":
        # Minimax profundidad 1 (evaluación posicional rápida)
        return _minimax_best(board, 1)

    if diff == "manager":
        # Minimax profundidad 2 con poda alfa-beta
        return _minimax_best(board, 2)

    if diff == "ceo":
        # Maestro: Minimax profundidad 3 con poda alfa-beta
        return _minimax_best(board, 3)

    if diff == "titanium":
        # Gran Maestro: Minimax profundidad 4 sobre las mejores 12 jugadas ordenadas
        legal_ordered = _ordered_moves(board)[:12]
        if not legal_ordered:
            return None
        best_move = None
        best_value = float('inf') if board.turn == chess.BLACK else -float('inf')
        for move in legal_ordered:
            board.push(move)
            board_value = minimax(board, 3, -float('inf'), float('inf'), board.turn == chess.WHITE)
            board.pop()
            if board.turn == chess.BLACK:
                if board_value < best_value:
                    best_value = board_value
                    best_move = move
            else:
                if board_value > best_value:
                    best_value = board_value
                    best_move = move
        return best_move or legal_ordered[0]

    return random.choice(legal_moves)

@router.post("/validate", response_model=ChessMoveResponse)
def validate_move(request: ChessMoveRequest, current_user = Depends(get_current_active_user)):
    try:
        board = chess.Board(request.fen)
        move = chess.Move.from_uci(request.move_uci)
        if move in board.legal_moves:
            board.push(move)
            return ChessMoveResponse(fen=board.fen(), move_uci=move.uci(), game_over=board.is_game_over(), result=board.result() if board.is_game_over() else None)
        return ChessMoveResponse(fen=request.fen, is_valid=False)
    except Exception as e: raise HTTPException(status_code=400, detail=str(e))

from app.services.progress_service import grant_eloquence_points
from app.database import get_db
from sqlalchemy.orm import Session

@router.post("/engine-move", response_model=ChessMoveResponse)
async def engine_move(
    request: ChessMoveRequest,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    try:
        board = chess.Board(request.fen)
        if board.is_game_over():
            return ChessMoveResponse(fen=board.fen(), game_over=True, result=board.result())
            
        move = await asyncio.to_thread(get_engine_move, board, request.difficulty)
        if move:
            board.push(move)
            game_over = board.is_game_over()
            result = board.result() if game_over else None
            
            # 🔥 SI EL USUARIO GANÓ (Result 1-0), OTORGAR PUNTOS SEGÚN DIFICULTAD
            if game_over and result == "1-0":
                reward_map = {
                    "principiante": 10,
                    "asociado": 20,
                    "analista": 40,
                    "manager": 75,
                    "ceo": 120,
                    "titanium": 250,
                }
                points = reward_map.get((request.difficulty or "").lower(), 25)
                grant_eloquence_points(db, current_user.id, points)

            return ChessMoveResponse(fen=board.fen(), move_uci=move.uci(), game_over=game_over, result=result)
        
        return ChessMoveResponse(fen=board.fen(), game_over=True, result=board.result())
    except Exception as e: raise HTTPException(status_code=400, detail=str(e))

@router.get("/ai-opening")
def get_ai_opening(current_user = Depends(get_current_active_user)):
    import json
    import os
    file_path = "app/data/lessons/chess/ai_openings.json"
    if os.path.exists(file_path):
        with open(file_path, "r", encoding="utf-8") as f:
            openings = json.load(f)
            return random.choice(openings)
    return {'name': 'Estándar', 'fen': 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'}


from app.db.models import MatchmakingQueue, ChessMatch, User, ChessProgress, ChessLesson, UserAchievement
from app.schemas.chess import MatchmakingQueueCreate, MatchmakingQueueResponse, MatchmakingStatusResponse, ChessProgressCreate
from sqlalchemy import func
import uuid
from datetime import datetime, timezone

@router.get("/progress")
def get_chess_progress(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    try:
        from sqlalchemy import or_
        all_progress = db.query(ChessProgress).filter(
            ChessProgress.user_id == current_user.id
        ).all()
        completed_lessons = [p.lesson_id for p in all_progress if p.status == "completed"]
        total_attempts = len(all_progress)
        accuracy = round((len(completed_lessons) / total_attempts) * 100) if total_attempts > 0 else 0

        matches = db.query(ChessMatch).filter(
            or_(ChessMatch.white_player_id == current_user.id, ChessMatch.black_player_id == current_user.id),
            ChessMatch.status.in_(["completed", "draw"])
        ).all()
        total_matches = len(matches)
        if total_matches > 0:
            wins = sum(
                1 for m in matches
                if m.winner_id == current_user.id or m.status == "draw"
            )
            win_rate = round((wins / total_matches) * 100)
        else:
            win_rate = None

        return {
            "completed_lessons": completed_lessons,
            "streak_days": int(getattr(current_user, "streak_days", 0) or 0),
            "xp": len(completed_lessons) * 15,
            "win_rate": win_rate,
            "accuracy": accuracy,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/progress")
def save_chess_progress(
    payload: ChessProgressCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    try:
        from app.services.progress_service import _update_user_streak, grant_eloquence_points

        # Asegurar que la lección exista en chess_lessons (evita error de ForeignKey en PostgreSQL para Bloques V-X)
        if not db.query(ChessLesson.id).filter(ChessLesson.id == payload.lesson_id).first():
            lesson_data = get_lesson_data(payload.lesson_id)
            derived_mod = lesson_data.get("module_id") or (
                payload.lesson_id.rsplit("-lsn", 1)[0] if "-lsn" in payload.lesson_id else "general"
            )
            db.add(ChessLesson(
                id=payload.lesson_id,
                module_id=derived_mod,
                title=lesson_data.get("title", payload.lesson_id),
                instruction=lesson_data.get("instruction", "Encuentra el mejor movimiento."),
                fen=lesson_data.get("fen", "start"),
                solution=lesson_data.get("solution", "FREE_PLAY"),
                hint=lesson_data.get("hint", ""),
                explanation=lesson_data.get("explanation", ""),
            ))
            db.flush()

        # Verificar si ya está completada
        existing = db.query(ChessProgress).filter(
            ChessProgress.user_id == current_user.id,
            ChessProgress.lesson_id == payload.lesson_id
        ).first()

        if existing:
            existing.status = payload.status
        else:
            new_prog = ChessProgress(
                user_id=current_user.id,
                lesson_id=payload.lesson_id,
                status=payload.status,
                earned_xp=25
            )
            db.add(new_prog)
            # Otorgar puntos de elocuencia por completarlo por primera vez
            grant_eloquence_points(db, current_user.id, 25)
            
        # Actualizar racha diaria
        _update_user_streak(db, current_user.id)
        
        # Revisar logro Grandmaster (5 lecciones)
        chess_completed = db.query(ChessProgress).filter(
            ChessProgress.user_id == current_user.id,
            ChessProgress.status == "completed"
        ).count()
        
        if chess_completed >= 5:
            exists_ach = db.query(UserAchievement).filter_by(
                user_id=current_user.id, achievement_code="chess_grandmaster"
            ).first()
            if not exists_ach:
                db.add(UserAchievement(user_id=current_user.id, achievement_code="chess_grandmaster"))

        db.commit()
        return {"msg": "Progreso guardado correctamente"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

from app.schemas.chess import MatchmakingQueueCreate, MatchmakingQueueResponse, MatchmakingStatusResponse
from sqlalchemy import func
import uuid
from datetime import datetime, timezone

@router.post("/matchmaking/join", response_model=MatchmakingQueueResponse)
def join_matchmaking(
    payload: MatchmakingQueueCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    try:
        # 1. Verificar si el usuario ya está en la cola
        existing = db.query(MatchmakingQueue).filter(MatchmakingQueue.user_id == current_user.id).first()
        if existing:
            existing.time_control = payload.time_control
            existing.elo_rating = payload.elo_rating
            existing.elo_range = payload.elo_range
            existing.queued_at = func.now()
            db.commit()
            db.refresh(existing)
            existing.status = "queued"
            return existing

        # 2. Buscar oponente compatible en la cola
        diff = func.abs(MatchmakingQueue.elo_rating - payload.elo_rating)
        opponent_queue = db.query(MatchmakingQueue).filter(
            MatchmakingQueue.user_id != current_user.id,
            MatchmakingQueue.time_control == payload.time_control,
            (diff <= payload.elo_range) | (diff <= MatchmakingQueue.elo_range)
        ).order_by(MatchmakingQueue.queued_at.asc()).first()

        if opponent_queue:
            # Emparejamiento exitoso. Crear ChessMatch en BD
            match_id = str(uuid.uuid4())
            
            if random.choice([True, False]):
                white_id = current_user.id
                black_id = opponent_queue.user_id
            else:
                white_id = opponent_queue.user_id
                black_id = current_user.id

            match_obj = ChessMatch(
                id=match_id,
                white_player_id=white_id,
                black_player_id=black_id,
                current_fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
                status="active",
                white_time_ms=600000,
                black_time_ms=600000
            )
            db.add(match_obj)
            db.delete(opponent_queue)
            db.commit()

            return MatchmakingQueueResponse(
                id=9999,
                user_id=current_user.id,
                time_control=payload.time_control,
                elo_rating=payload.elo_rating,
                elo_range=payload.elo_range,
                queued_at=datetime.now(timezone.utc),
                status="matched"
            )

        # No hay oponente, insertar en cola
        new_queue = MatchmakingQueue(
            user_id=current_user.id,
            time_control=payload.time_control,
            elo_rating=payload.elo_rating,
            elo_range=payload.elo_range
        )
        db.add(new_queue)
        db.commit()
        db.refresh(new_queue)
        
        new_queue.status = "queued"
        return new_queue
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

@router.delete("/matchmaking/leave")
def leave_matchmaking(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    try:
        queued = db.query(MatchmakingQueue).filter(MatchmakingQueue.user_id == current_user.id).first()
        if queued:
            db.delete(queued)
            db.commit()
        return {"msg": "Left matchmaking queue"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/matchmaking/status", response_model=MatchmakingStatusResponse)
def matchmaking_status(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    try:
        # 1. Si está en la cola, verificar tiempo transcurrido
        queued = db.query(MatchmakingQueue).filter(MatchmakingQueue.user_id == current_user.id).first()
        if queued:
            # Calcular segundos en cola
            queued_at_val = queued.queued_at
            if queued_at_val.tzinfo is None:
                queued_at_val = queued_at_val.replace(tzinfo=timezone.utc)
            else:
                queued_at_val = queued_at_val.astimezone(timezone.utc)
            elapsed_sec = (datetime.now(timezone.utc) - queued_at_val).total_seconds()
            
            if elapsed_sec > 12:
                # Emparejar con OnixAI Bot
                bot_username = "Bot-Manager"
                bot = db.query(User).filter(User.username == bot_username).first()
                if not bot:
                    bot = User(
                        username=bot_username,
                        hashed_password="bot_placeholder_password",
                        role="bot",
                        chess_elo=1400,
                        chess_tactical_elo=1200,
                        is_active=True
                    )
                    db.add(bot)
                    db.flush()

                match_id = str(uuid.uuid4())
                match_obj = ChessMatch(
                    id=match_id,
                    white_player_id=current_user.id,
                    black_player_id=bot.id,
                    current_fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
                    status="active"
                )
                db.add(match_obj)
                db.delete(queued)
                db.commit()

                return MatchmakingStatusResponse(
                    status="matched",
                    match_id=match_id,
                    your_color="white",
                    opponent_username=bot.username,
                    opponent_elo=bot.chess_elo
                )
            
            return MatchmakingStatusResponse(status="queued")

        # 2. Si no está en cola, verificar si fue emparejado recientemente
        match_obj = db.query(ChessMatch).filter(
            ((ChessMatch.white_player_id == current_user.id) | (ChessMatch.black_player_id == current_user.id)),
            ChessMatch.status == "active"
        ).order_by(ChessMatch.created_at.desc()).first()

        if match_obj:
            if match_obj.white_player_id == current_user.id:
                opponent_id = match_obj.black_player_id
                your_color = "white"
            else:
                opponent_id = match_obj.white_player_id
                your_color = "black"

            opponent = db.query(User).filter(User.id == opponent_id).first()
            opponent_username = opponent.username if opponent else "Oponente"
            opponent_elo = opponent.chess_elo if opponent else 1200

            return MatchmakingStatusResponse(
                status="matched",
                match_id=match_obj.id,
                your_color=your_color,
                opponent_username=opponent_username,
                opponent_elo=opponent_elo
            )

        return MatchmakingStatusResponse(status="idle")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/lessons/{lesson_id}")
async def get_chess_lesson(
    lesson_id: str,
    current_user = Depends(get_current_active_user)
):
    """
    Retorna la data de una lección de ajedrez (FEN, solución) y genera la instrucción/explicación dinámicamente con IA.
    """
    try:
        import os
        import json
        
        # 1. Obtener la data (de JSON si es daily-puzzle, o del catálogo)
        if lesson_id.startswith("daily-puzzle-"):
            day_str = lesson_id.replace("daily-puzzle-", "")
            file_path = f"app/data/lessons/chess/{day_str}.json"
            if os.path.exists(file_path):
                with open(file_path, "r", encoding="utf-8") as f:
                    data = json.load(f)
            else:
                data = {"fen": "3k4/8/8/3p4/8/8/8/3R2K1 w - - 0 1", "solution": "FREE_PLAY"}
        else:
            data = get_lesson_data(lesson_id)
            
        fen = data.get("fen", "start")
        solution = data.get("solution", "")
        
        # 2. Usar la data estática curada en lugar de Gemini
        return {
            "id": lesson_id,
            "fen": fen,
            "solution": solution,
            "title": data.get("title", f"Lección: {lesson_id}"),
            "instruction": data.get("instruction", "Encuentra el mejor movimiento."),
            "explanation": data.get("explanation", "¡Excelente jugada!")
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/arena-summary")
def get_arena_summary(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    """
    Devuelve estadísticas reales de Arena PvP, historial reciente y clasificación global por ELO.
    """
    try:
        from sqlalchemy import or_

        finished_matches = db.query(ChessMatch).filter(
            or_(ChessMatch.white_player_id == current_user.id, ChessMatch.black_player_id == current_user.id),
            ChessMatch.status.in_(["completed", "draw"])
        ).order_by(ChessMatch.created_at.desc()).all()

        total_matches = len(finished_matches)
        wins = 0
        draws = 0
        losses = 0

        opponent_ids = set()
        for m in finished_matches:
            opp_id = m.black_player_id if m.white_player_id == current_user.id else m.white_player_id
            if opp_id:
                opponent_ids.add(opp_id)
        opp_map = {}
        if opponent_ids:
            for u in db.query(User).filter(User.id.in_(list(opponent_ids))).all():
                opp_map[u.id] = u

        recent_matches = []
        for idx, m in enumerate(finished_matches):
            if m.status == "draw" or m.winner_id is None:
                draws += 1
                result_label = "Tablas"
                elo_delta = "0"
            elif m.winner_id == current_user.id:
                wins += 1
                result_label = "Victoria"
                elo_delta = "+15"
            else:
                losses += 1
                result_label = "Derrota"
                elo_delta = "-15"

            if idx < 10:
                is_white = m.white_player_id == current_user.id
                opp_id = m.black_player_id if is_white else m.white_player_id
                opp_user = opp_map.get(opp_id)
                recent_matches.append({
                    "match_id": m.id,
                    "opponent_username": opp_user.username if opp_user else "Oponente Arena",
                    "opponent_elo": int(getattr(opp_user, "chess_elo", 1200) or 1200) if opp_user else 1200,
                    "your_color": "Blancas" if is_white else "Negras",
                    "result": result_label,
                    "elo_change": elo_delta,
                    "played_at": m.created_at.isoformat() if m.created_at else None,
                })

        win_rate = round((wins / total_matches) * 100) if total_matches > 0 else 0
        draw_rate = round((draws / total_matches) * 100) if total_matches > 0 else 0
        loss_rate = max(0, 100 - win_rate - draw_rate) if total_matches > 0 else 0

        # Leaderboard global por ELO PvP (ordenamiento determinístico evitando NULLS FIRST)
        users = (
            db.query(User)
            .filter(User.is_active == True, User.role != "bot")
            .all()
        )
        users.sort(
            key=lambda u: (
                int(getattr(u, "chess_elo", 1200) or 1200),
                int(getattr(u, "chess_tactical_elo", 800) or 800),
                -int(u.id),
            ),
            reverse=True,
        )
        all_finished = db.query(ChessMatch).filter(
            ChessMatch.status.in_(["completed", "draw"])
        ).all()
        match_counts: dict[int, list[int]] = {}  # user_id -> [total, wins]
        for m in all_finished:
            for pid in (m.white_player_id, m.black_player_id):
                if not pid:
                    continue
                rec = match_counts.setdefault(pid, [0, 0])
                rec[0] += 1
                if m.winner_id == pid:
                    rec[1] += 1

        def elo_rank_label(elo: int) -> str:
            if elo >= 2350:
                return "IM / GM"
            if elo >= 2200:
                return "Maestro FIDE"
            if elo >= 2000:
                return "Maestro Nacional"
            if elo >= 1800:
                return "Experto"
            if elo >= 1600:
                return "Categoría B"
            if elo >= 1400:
                return "Club"
            return "Asociado"

        leaderboard = []
        me_included = False
        for idx, u in enumerate(users):
            elo_val = int(getattr(u, "chess_elo", 1200) or 1200)
            rec = match_counts.get(u.id, [0, 0])
            u_win_rate = round((rec[1] / rec[0]) * 100) if rec[0] > 0 else None
            is_me = u.id == current_user.id
            if idx < 15 or is_me:
                if is_me:
                    me_included = True
                leaderboard.append({
                    "rank": idx + 1,
                    "username": u.username,
                    "chess_elo": elo_val,
                    "tactical_elo": int(getattr(u, "chess_tactical_elo", 800) or 800),
                    "matches_played": rec[0],
                    "win_rate": u_win_rate,
                    "tier_label": elo_rank_label(elo_val),
                    "is_me": is_me,
                })
            if len(leaderboard) >= 15 and me_included:
                break

        return {
            "stats": {
                "total_matches": total_matches,
                "wins": wins,
                "draws": draws,
                "losses": losses,
                "win_rate": win_rate,
                "draw_rate": draw_rate,
                "loss_rate": loss_rate,
            },
            "recent_matches": recent_matches,
            "leaderboard": leaderboard,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
