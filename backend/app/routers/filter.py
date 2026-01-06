# app/routers/filter.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.filter import FilterCreate

router = APIRouter(prefix="/filters", tags=["filters"])

@router.post("")
def save_filter(
    payload: FilterCreate,
    db: Session = Depends(get_db),
):
    print("📥 受信:", payload)
    return {"status": "ok"}
