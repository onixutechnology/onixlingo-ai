import asyncio
import logging
from datetime import datetime, timedelta, timezone
from app.database import SessionLocal
from app.db import models
from app.services.email_service import send_campaign_emails
from app.services.push_service import send_campaign_pushes

logger = logging.getLogger("OnixLingo.Scheduler")


class MockUser:
    def __init__(self, email):
        self.email = email
        self.first_name = "Usuario"
        self.username = "Usuario"


async def process_scheduled_campaigns():
    """
    Revisa la BD en busca de campañas programadas pendientes cuya fecha ya se cumplió.
    """
    db = SessionLocal()
    try:
        now = datetime.now(timezone.utc)
        pending_campaigns = db.query(models.Campaign).filter(
            models.Campaign.status == "pending",
            models.Campaign.is_scheduled == True,
            models.Campaign.scheduled_at <= now
        ).all()

        for campaign in pending_campaigns:
            logger.info(f"⏳ Procesando campaña programada: {campaign.title} (ID: {campaign.id})")

            users = []
            if campaign.target_audience == "manual":
                logger.warning(f"Campaña {campaign.id} es manual. Omitiendo usuarios manuales no guardados.")
            else:
                user_query = db.query(models.User)
                if campaign.target_audience == "pro_only":
                    user_query = user_query.filter(models.User.is_pro == True)
                elif campaign.target_audience in ("free_only", "inactive_7_days"):
                    user_query = user_query.filter(models.User.is_pro == False)
                users = user_query.all()

            if campaign.campaign_type in ["welcome", "inactive", "promo", "custom", "email_push", "both"] and users:
                email_tpl = "custom" if campaign.campaign_type in ["email_push", "both"] else campaign.campaign_type
                await asyncio.to_thread(
                    send_campaign_emails,
                    users=users,
                    template_type=email_tpl,
                    subject=campaign.title,
                    custom_body=campaign.body,
                )
            if campaign.campaign_type in ["push", "email_push", "both"] and users:
                user_ids = [u.id for u in users if getattr(u, "id", None) is not None]
                if user_ids:
                    db_subs = db.query(models.PushSubscription).filter(
                        models.PushSubscription.user_id.in_(user_ids)
                    ).all()
                    subs_list = [{
                        "endpoint": sub.endpoint,
                        "p256dh": sub.p256dh,
                        "auth": sub.auth,
                    } for sub in db_subs]

                    if subs_list:
                        await asyncio.to_thread(
                            send_campaign_pushes,
                            subscriptions=subs_list,
                            subject=campaign.title,
                            custom_body=campaign.body,
                        )

            if campaign.frequency == "once":
                campaign.status = "sent"
                campaign.sent_at = now
            else:
                base_time = campaign.scheduled_at or now
                if base_time.tzinfo is None:
                    base_time = base_time.replace(tzinfo=timezone.utc)
                if campaign.frequency == "daily":
                    campaign.scheduled_at = base_time + timedelta(days=1)
                elif campaign.frequency == "weekly":
                    campaign.scheduled_at = base_time + timedelta(weeks=1)
                elif campaign.frequency == "monthly":
                    campaign.scheduled_at = base_time + timedelta(days=30)
                campaign.sent_at = now

            db.commit()
            logger.info(f"✅ Campaña programada {campaign.id} procesada con éxito.")

    except Exception as e:
        db.rollback()
        logger.error(f"❌ Error al procesar campañas programadas: {e}")
    finally:
        db.close()


async def cron_loop():
    """Bucle en background para procesar campañas programadas."""
    logger.info("🕒 Motor CRON de OnixLingo iniciado.")
    try:
        while True:
            await process_scheduled_campaigns()
            await asyncio.sleep(60)
    except asyncio.CancelledError:
        logger.info("🛑 Motor CRON detenido (Shutting down).")
