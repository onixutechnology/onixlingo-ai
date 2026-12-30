import enum
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Text, func, Float, JSON, UniqueConstraint
from sqlalchemy.orm import relationship
from app.db.base import Base

# --- ENUMS ---
class LessonType(str, enum.Enum):
    STANDARD = "standard"
    PRO = "pro"
    VOCAB = "vocab"

# --- MODELOS ---
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=True)
    hashed_password = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    role = Column(String, default="student")
    
    # 🔥 Sistema de Verificación Beta
    beta_code = Column(String, nullable=True) 
    
    # 🔥 Sistema de Suscripciones (Ahora con Paddle)
    is_pro = Column(Boolean, default=False) 
    tier = Column(String, default="free") 
    valid_until = Column(DateTime(timezone=True), nullable=True) 
    paddle_customer_id = Column(String, unique=True, index=True, nullable=True) 
    paddle_subscription_id = Column(String, unique=True, index=True, nullable=True)
    
    # 🔥 Sistema de Referidos
    referral_code = Column(String, unique=True, index=True, nullable=True) 
    
    # 🔥 Identidad y Contacto
    full_name = Column(String, nullable=True)
    phone = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # 🔥 Gamificación: Rachas (Streaks) y Elocuencia
    streak_days = Column(Integer, default=0)
    eloquence_points = Column(Integer, default=0)
    country_code = Column(String, default="MX") # 🔥 NUEVO: Filtro por países
    chess_elo = Column(Integer, default=1200, nullable=False)
    chess_tactical_elo = Column(Integer, default=800, nullable=False)
    last_activity_at = Column(DateTime(timezone=True), nullable=True)

    # Relaciones
    progress = relationship("Progress", back_populates="owner", cascade="all, delete-orphan")
    achievements = relationship("UserAchievement", back_populates="user", cascade="all, delete-orphan")
    chess_progress = relationship("ChessProgress", back_populates="user", cascade="all, delete-orphan")


class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    lesson_id = Column(String, index=True, nullable=False)
    lesson_type = Column(String, default="standard") 
    
    # 🌍 NUEVO: Idioma del progreso (en, fr, zh)
    language = Column(String, default="en", index=True)

    stars = Column(Integer, default=0)
    score = Column(Integer, default=0)
    current_step = Column(Integer, default=0)
    total_steps = Column(Integer, default=1)
    status = Column(String, default="locked") 
    difficulty_completed = Column(String, default="easy")
    tickets_earned = Column(Integer, default=1)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    owner = relationship("User", back_populates="progress")

    @property
    def is_unlocked(self) -> bool:
        return self.status in ["active", "completed"]

    @property
    def percentage(self) -> int:
        if self.total_steps and self.total_steps > 0:
            return int((self.current_step / self.total_steps) * 100)
        return 0

class UserAchievement(Base):
    __tablename__ = "user_achievements"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    achievement_code = Column(String, index=True)
    earned_at = Column(DateTime(timezone=True), server_default=func.now())
    user = relationship("User", back_populates="achievements")

# =====================================================================
# ♟️ MODELOS DE AJEDREZ (CHESS ACADEMY)
# =====================================================================

class ChessLesson(Base):
    __tablename__ = "chess_lessons"

    id = Column(String, primary_key=True, index=True)
    module_id = Column(String, index=True, nullable=False) 
    title = Column(String, nullable=False)
    instruction = Column(Text, nullable=False)
    fen = Column(String, nullable=False) 
    solution = Column(String, nullable=False) 
    hint = Column(Text)
    explanation = Column(Text)

class ChessProgress(Base):
    __tablename__ = "chess_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    lesson_id = Column(String, ForeignKey("chess_lessons.id"), nullable=False)
    
    # 🌍 NUEVO: Idioma del progreso de ajedrez
    language = Column(String, default="en", index=True)

    status = Column(String, default="completed")
    earned_xp = Column(Integer, default=25)
    completed_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relación inversa
    user = relationship("User", back_populates="chess_progress")

# =====================================================================
# ♟️ PvP CHESS PERSISTENCE
# =====================================================================

class ChessMatch(Base):
    __tablename__ = "chess_matches"

    id = Column(String, primary_key=True, index=True)
    white_player_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    black_player_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    current_fen = Column(String, default="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1")
    status = Column(String, default="active") # active, completed, draw
    winner_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    white_time_ms = Column(Integer, default=600000) # 10 min
    black_time_ms = Column(Integer, default=600000)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class ChessMove(Base):
    __tablename__ = "chess_moves"

    id = Column(Integer, primary_key=True, index=True)
    match_id = Column(String, ForeignKey("chess_matches.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    move_san = Column(String, nullable=False)
    move_uci = Column(String, nullable=False)
    fen_after = Column(String, nullable=False)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())


class MatchmakingQueue(Base):
    __tablename__ = "matchmaking_queue"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False, index=True)
    time_control = Column(String, nullable=False)  # bullet, blitz, rapid, classical
    elo_rating = Column(Integer, nullable=False)
    elo_range = Column(Integer, default=100)
    queued_at = Column(DateTime(timezone=True), server_default=func.now(), index=True)

    user = relationship("User", foreign_keys=[user_id])


class PromoCoupon(Base):
    __tablename__ = "promo_coupons"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String, unique=True, index=True, nullable=False)
    is_used = Column(Boolean, default=False)
    used_by_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    used_at = Column(DateTime(timezone=True), nullable=True)


class BetaCode(Base):
    __tablename__ = "beta_codes"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String, unique=True, index=True, nullable=False)
    is_used = Column(Boolean, default=False)
    used_by_email = Column(String, nullable=True)
    used_at = Column(DateTime(timezone=True), nullable=True)


class SpeechPracticeLog(Base):
    __tablename__ = "speech_practice_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class AIPracticeLog(Base):
    __tablename__ = "ai_practice_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    action_type = Column(String, default="chat") # "chat" o "writing"
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class ExamAttempt(Base):
    __tablename__ = "exam_attempts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    exam_id = Column(String, index=True, nullable=False)
    started_at = Column(DateTime(timezone=True), server_default=func.now())
    finished_at = Column(DateTime(timezone=True), nullable=True)
    score = Column(Integer, default=0)
    time_limit_seconds = Column(Integer, default=7200) 
    status = Column(String, default="active") # active, completed, expired

    user = relationship("User")


class AIConfiguration(Base):
    __tablename__ = "ai_configurations"

    id = Column(Integer, primary_key=True, index=True)
    engine_name = Column(String, unique=True, index=True, nullable=False)
    system_prompt = Column(Text, nullable=False)
    temperature = Column(String, default="0.7")
    model_version = Column(String, default="gemini-2.5-flash")
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

class SupportTicket(Base):
    __tablename__ = "support_tickets"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    subject = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    status = Column(String, default="open") 
    priority = Column(String, default="normal")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    
    user = relationship("User")

class SystemAuditLog(Base):
    __tablename__ = "system_audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    admin_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    action = Column(String, nullable=False)
    details = Column(Text, nullable=True)
    ip_address = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class GlobalSetting(Base):
    __tablename__ = "global_settings"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String, unique=True, index=True, nullable=False)
    value = Column(String, nullable=False)
    description = Column(String, nullable=True)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    body = Column(Text, nullable=False)
    target_audience = Column(String, default="all")
    campaign_type = Column(String, default="email")
    status = Column(String, default="sent") # pending, sent, failed
    is_scheduled = Column(Boolean, default=False)
    scheduled_at = Column(DateTime(timezone=True), nullable=True)
    frequency = Column(String, default="once") # once, daily, weekly, monthly
    sent_at = Column(DateTime(timezone=True), server_default=func.now())

class Referral(Base):
    __tablename__ = "referrals"

    id = Column(Integer, primary_key=True, index=True)
    referrer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    referred_id = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True)
    status = Column(String, default="pending") # pending, rewarded
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    rewarded_at = Column(DateTime(timezone=True), nullable=True)

    # Relaciones para joins fáciles
    referrer = relationship("User", foreign_keys=[referrer_id])
    referred = relationship("User", foreign_keys=[referred_id])

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    amount = Column(Float, nullable=False)
    currency = Column(String, default="USD")
    status = Column(String, default="completed") # completed, failed, refunded
    paddle_transaction_id = Column(String, nullable=True, unique=True)
    tier_purchased = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User")

class BlogPost(Base):
    __tablename__ = "blog_posts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    slug = Column(String, unique=True, index=True, nullable=False)
    content = Column(Text, nullable=False)
    author = Column(String, default="OnixLingo Team")
    status = Column(String, default="draft") # draft, published
    views = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

class PushSubscription(Base):
    __tablename__ = "push_subscriptions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    endpoint = Column(String, unique=True, index=True, nullable=False)
    p256dh = Column(String, nullable=False)
    auth = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    user = relationship("User")


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(Integer, primary_key=True, index=True)
    lesson_id = Column(String, index=True, nullable=False)
    language = Column(String(10), index=True, nullable=False, default="en")
    category = Column(String(20), index=True, nullable=False, default="standard")
    title = Column(String, nullable=False, default="")
    level = Column(String(20), default="A1")
    total_xp = Column(Integer, default=0)
    content_json = Column(JSON, nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    __table_args__ = (
        UniqueConstraint("lesson_id", "language", "category", name="uq_lesson_lang_cat"),
    )


class Certificate(Base):
    __tablename__ = "certificates"

    id = Column(Integer, primary_key=True, index=True)
    folio = Column(String(48), unique=True, index=True, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    lesson_id = Column(String(128), index=True, nullable=False)
    lesson_type = Column(String(32), default="standard", nullable=False)
    language = Column(String(16), default="en", nullable=False)
    student_name = Column(String(255), nullable=False)
    title = Column(String(255), nullable=False)
    score = Column(Integer, default=0, nullable=False)
    score_label = Column(String(100), default="Precisión General", nullable=False)
    score_display = Column(String(64), default="0%", nullable=False)
    cefr_level = Column(String(16), default="A1", nullable=False)
    tier_label = Column(String(64), default="Suficiente", nullable=False)
    xp_earned = Column(Integer, default=0, nullable=False)
    signature_hmac = Column(String(64), nullable=False)
    is_revoked = Column(Boolean, default=False, nullable=False)
    issued_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    user = relationship("User")

    __table_args__ = (
        UniqueConstraint("user_id", "lesson_id", "language", name="uq_certificate_user_lesson_lang"),
    )
