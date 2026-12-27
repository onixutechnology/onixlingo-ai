import os
from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from pydantic import BaseModel

from app.config import settings
from app.database import get_db
from app.db.models import User, PromoCoupon, GlobalSetting, Referral, Transaction
from app.api.deps import get_current_active_user

# --- PADDLE SDK IMPORTS ---
from paddle_billing import Client, Environment, Options
from paddle_billing.Notifications import Secret, Verifier

router = APIRouter()

# --- CONFIGURACIÓN DE PADDLE ---
PADDLE_API_KEY = settings.PADDLE_API_KEY
PADDLE_WEBHOOK_SECRET = settings.PADDLE_WEBHOOK_SECRET
PADDLE_ENV = settings.PADDLE_ENVIRONMENT
FRONTEND_URL = settings.FRONTEND_URL

# Inicializar Cliente de Paddle
if PADDLE_API_KEY:
    paddle_env = Environment.SANDBOX if PADDLE_ENV == "sandbox" else Environment.PRODUCTION
    paddle_client = Client(PADDLE_API_KEY, options=Options(paddle_env))
else:
    paddle_client = None


class ReferralApply(BaseModel):
    referral_code: str


class CouponRedeem(BaseModel):
    code: str


def seed_coupons_if_empty(db: Session):
    # Eliminar cupones antiguos simples si existen
    db.query(PromoCoupon).filter(PromoCoupon.code.like("ONIX-TITANIUM-%")).delete(synchronize_session=False)
    db.commit()

    count = db.query(PromoCoupon).count()
    if count == 0:
        complex_codes = [
            "TZ89P2M4QX", "L5V9K1R3WB", "J7C4N8T2FD", "Y3M9P6S1ZG", "H8X2W4B9LQ",
            "F1K7D3N9RC", "B5V9J4P2MS", "W3S8T2C4NK", "G9Y1M6R3PD", "Q8Z2K4V9LB",
            "D7F1J3N9TC", "X5P9V2M4SK", "R8W2K4B9YD", "L3V9N1P3MG", "J7C4T8R2KD",
            "Y9M3S6P1ZF", "N5K7D2P9RC", "V8S2J4B9ML", "A4P8T2C9NK", "E9Y1M6R3PD",
            "U8Z2K4V9LB", "I7F1J3N9TC", "O5P9V2M4SK", "P8W2K4B9YD", "S3V9N1P3MG",
            "Z7C4T8R2KD", "K9M3S6P1ZF", "C5K7D2P9RC", "M8S2J4B9ML", "B3P8T2C4NK",
            "F9Y1M6R3PD", "H8Z2K4V9LB", "L7F1J3N9TC", "W5P9V2M4SK", "Y8W2K4B9YD",
            "X3V9N1P3MG", "Q7C4T8R2KD", "R9M3S6P1ZF", "D5K7D2P9RC", "G8S2J4B9ML",
            "P3P8T2C4NK", "T9Y1M6R3PD", "V8Z2K4V9LB", "N7F1J3N9TC", "J5P9V2M4SK",
            "K8W2K4B9YD", "S3V9N1P3MX", "M7C4T8R2KX", "F9M3S6P1ZX", "H5K7D2P9RX"
        ]
        coupons = [PromoCoupon(code=code, is_used=False) for code in complex_codes]
        db.add_all(coupons)
        db.commit()


@router.post("/redeem-coupon")
def redeem_coupon(
    payload: CouponRedeem,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Canjea un cupón promocional para obtener 30 días de plan Titanium Pro gratis.
    """
    seed_coupons_if_empty(db)

    code_upper = payload.code.strip().upper()
    coupon = db.query(PromoCoupon).filter(PromoCoupon.code == code_upper).first()

    if not coupon:
        raise HTTPException(
            status_code=404,
            detail="El cupón ingresado no es válido o no existe."
        )

    if coupon.is_used:
        raise HTTPException(
            status_code=400,
            detail="Este cupón ya ha sido utilizado."
        )

    now = datetime.utcnow()

    coupon.is_used = True
    coupon.used_by_id = current_user.id
    coupon.used_at = now

    user_valid_until = current_user.valid_until if current_user.valid_until and current_user.valid_until > now else now
    current_user.valid_until = user_valid_until + timedelta(days=30)
    current_user.is_pro = True
    is_exec_coupon = "EXEC" in code_upper or "TITANIUM" in code_upper
    if is_exec_coupon:
        current_user.tier = "executive"
    elif (current_user.tier or "free").lower() == "free":
        current_user.tier = "pro"

    db.commit()

    plan_label = "Executive" if is_exec_coupon else "PRO"
    return {
        "message": f"¡Cupón canjeado con éxito! Tu plan {plan_label} se ha activado por 30 días.",
        "valid_until": current_user.valid_until.strftime("%Y-%m-%d %H:%M:%S")
    }


@router.post("/apply-referral")
def apply_referral_code(
    payload: ReferralApply,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Aplica un código de referido una única vez por usuario. Le da 30 días VIP al invitado y al dueño del código.
    """
    referrer = db.query(User).filter(User.referral_code == payload.referral_code.strip()).first()

    if not referrer:
        raise HTTPException(status_code=404, detail="Código de referido inválido o no existe.")

    if referrer.id == current_user.id:
        raise HTTPException(status_code=400, detail="No puedes usar tu propio código.")

    already_referred = db.query(Referral).filter(Referral.referred_id == current_user.id).first()
    if already_referred:
        raise HTTPException(status_code=400, detail="Ya has canjeado un código de referido anteriormente.")

    now = datetime.utcnow()

    user_valid_until = current_user.valid_until if current_user.valid_until and current_user.valid_until > now else now
    current_user.valid_until = user_valid_until + timedelta(days=30)
    current_user.is_pro = True
    if (current_user.tier or "free").lower() == "free":
        current_user.tier = "pro"

    referrer_valid_until = referrer.valid_until if referrer.valid_until and referrer.valid_until > now else now
    referrer.valid_until = referrer_valid_until + timedelta(days=30)
    referrer.is_pro = True
    if (referrer.tier or "free").lower() == "free":
        referrer.tier = "pro"

    db.add(Referral(
        referrer_id=referrer.id,
        referred_id=current_user.id,
        status="rewarded",
        rewarded_at=now
    ))

    db.commit()

    return {"message": "¡Código aplicado! Se han añadido 30 días Premium a tu cuenta."}


class DevUpgradeRequest(BaseModel):
    tier: str = "pro"


@router.post("/dev-activate-pro")
def dev_activate_pro(
    payload: DevUpgradeRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Entorno Local de Desarrollo (solo administradores fuera de producción).
    """
    if settings.is_production or getattr(current_user, "role", "student") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Endpoint deshabilitado fuera de entorno de desarrollo administrativo."
        )
    allowed_tiers = {"pro", "executive", "titanium", "free"}
    requested_tier = payload.tier.lower()
    if requested_tier not in allowed_tiers:
        raise HTTPException(status_code=400, detail="Tier inválido.")

    now = datetime.utcnow()
    current_user.is_pro = requested_tier != "free"
    current_user.tier = requested_tier
    current_user.valid_until = (now + timedelta(days=30)) if requested_tier != "free" else None
    db.commit()
    return {"message": f"¡Modo Desarrollo: Plan {requested_tier.upper()} activado exitosamente!"}


@router.post("/create-portal-session")
def create_paddle_portal_session(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Genera un enlace seguro para que el usuario gestione su suscripción en Paddle.
    """
    if not paddle_client:
        raise HTTPException(status_code=500, detail="Paddle no está configurado en el servidor.")

    customer_id = getattr(current_user, "paddle_customer_id", None)

    if not customer_id:
        raise HTTPException(status_code=400, detail="Aún no tienes una suscripción activa para gestionar.")

    try:
        from paddle_billing.Resources.CustomerPortalSessions.Operations import CreateCustomerPortalSession

        session_data = CreateCustomerPortalSession(
            customer_ids=[customer_id]
        )
        portal_session = paddle_client.customer_portal_sessions.create(session_data)

        return {"url": portal_session.urls.general.href}

    except Exception as e:
        print(f"❌ Error en portal de Paddle: {str(e)}")
        raise HTTPException(status_code=500, detail="Error interno conectando con el portal de pagos.")


@router.post("/webhook")
async def paddle_webhook(request: Request, db: Session = Depends(get_db)):
    """
    Recibe las notificaciones en tiempo real de Paddle con validación obligatoria de firma.
    """
    import json

    if not PADDLE_WEBHOOK_SECRET:
        raise HTTPException(status_code=503, detail="PADDLE_WEBHOOK_SECRET no configurado en el servidor.")

    body = await request.body()
    body_str = body.decode("utf-8")

    class _PaddleVerifyRequest:
        def __init__(self, headers, raw_body: bytes):
            self.headers = headers
            self.body = raw_body

    try:
        verifier = Verifier()
        is_valid = verifier.verify(_PaddleVerifyRequest(request.headers, body), Secret(PADDLE_WEBHOOK_SECRET))
    except Exception as e:
        print(f"⚠️ Alerta de Seguridad: Error verificando firma Paddle -> {str(e)}")
        raise HTTPException(status_code=400, detail="Firma de Paddle inválida")

    if not is_valid:
        print("⚠️ Alerta de Seguridad: Firma de Webhook Paddle Inválida.")
        raise HTTPException(status_code=400, detail="Firma de Paddle inválida")

    try:
        payload = json.loads(body_str)
    except Exception:
        raise HTTPException(status_code=400, detail="JSON inválido en webhook")

    event_type = payload.get("event_type", "")
    data = payload.get("data", {}) or {}

    try:
        custom_data = data.get("custom_data") or {}
        internal_user_id = custom_data.get("internal_user_id") if isinstance(custom_data, dict) else None

        user = None
        if internal_user_id:
            if str(internal_user_id).isdigit():
                user = db.query(User).filter(User.id == int(internal_user_id)).first()
            if not user:
                user = db.query(User).filter(User.username == str(internal_user_id)).first()
        if not user:
            customer_id = data.get("customer_id")
            if customer_id:
                user = db.query(User).filter(User.paddle_customer_id == customer_id).first()

        if not user:
            print(f"Usuario no encontrado para el evento: {event_type}")
            return {"status": "User not found"}

        if event_type in [
            "subscription.created",
            "subscription.trialing",
            "subscription.activated",
            "subscription.updated",
            "transaction.completed",
        ]:
            user.is_pro = True

            price_id = ""
            tier = custom_data.get("tier") if isinstance(custom_data, dict) else None

            if not tier:
                items = data.get("items") or []
                if items and isinstance(items, list):
                    price_obj = items[0].get("price") or {}
                    price_id = str(price_obj.get("id") or "").lower()

                if not price_id:
                    price_id = str(data.get("price_id") or "").lower()

                if "exec" in price_id or "titanium" in price_id:
                    tier = "executive"
                else:
                    tier = "pro"

            user.tier = tier
            sub_status = str(data.get("status") or "").lower()
            is_trialing = event_type == "subscription.trialing" or sub_status == "trialing"

            parsed_end = None
            billing_period = data.get("current_billing_period") or {}
            ends_at_raw = billing_period.get("ends_at") if isinstance(billing_period, dict) else None
            if ends_at_raw:
                try:
                    parsed_end = datetime.fromisoformat(str(ends_at_raw).replace("Z", "+00:00")).replace(tzinfo=None)
                except Exception:
                    parsed_end = None

            if parsed_end:
                user.valid_until = parsed_end
            elif is_trialing:
                user.valid_until = datetime.utcnow() + timedelta(days=7)
            else:
                user.valid_until = datetime.utcnow() + timedelta(days=32)
            user.paddle_customer_id = data.get("customer_id") or user.paddle_customer_id
            if event_type.startswith("subscription."):
                user.paddle_subscription_id = data.get("id") or user.paddle_subscription_id

            if event_type == "transaction.completed":
                paddle_txn_id = data.get("id") or ""
                if paddle_txn_id:
                    existing_tx = db.query(Transaction).filter(
                        Transaction.paddle_transaction_id == paddle_txn_id
                    ).first()
                    if not existing_tx:
                        amount = 29.99 if tier == "executive" else 9.99
                        currency = data.get("currency_code") or "USD"
                        try:
                            totals = (data.get("details") or {}).get("totals") or {}
                            grand_total = totals.get("grand_total")
                            if grand_total:
                                amount = float(grand_total) / 100
                        except Exception:
                            pass
                        db.add(Transaction(
                            user_id=user.id,
                            amount=amount,
                            currency=str(currency),
                            status="completed",
                            paddle_transaction_id=paddle_txn_id,
                            tier_purchased=tier,
                        ))

        elif event_type in ["subscription.canceled", "subscription.past_due"]:
            user.is_pro = False
            user.tier = "free"

        db.commit()
        return {"status": "success"}

    except Exception as e:
        db.rollback()
        print(f"❌ Error procesando el webhook: {str(e)}")
        return {"status": "error_acknowledged"}


@router.get("/public/pricing")
def get_public_pricing(db: Session = Depends(get_db)):
    """
    Obtiene los precios públicos configurados por el administrador
    para mostrarlos en la landing page y en la página de planes.
    """
    keys = [
        "display_price_pro_monthly",
        "display_price_pro_yearly",
        "display_price_exec_monthly",
        "display_price_exec_yearly"
    ]
    global_settings = db.query(GlobalSetting).filter(GlobalSetting.key.in_(keys)).all()

    pricing = {
        "display_price_pro_monthly": 129,
        "display_price_pro_yearly": 799,
        "display_price_exec_monthly": 249,
        "display_price_exec_yearly": 1499,
        "trial_days": 7
    }

    for s in global_settings:
        try:
            pricing[s.key] = int(s.value)
        except ValueError:
            pass

    return pricing
