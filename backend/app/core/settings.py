"""Unified settings re-export. Single source of truth lives in app.config."""
from app.config import Settings, settings

__all__ = ["Settings", "settings"]
