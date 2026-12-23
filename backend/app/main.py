"""Alias de compatibilidad: permite arrancar con `uvicorn app.main:app` o `uvicorn main:app`."""
from main import app  # noqa: F401
