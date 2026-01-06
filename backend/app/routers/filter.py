from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.filter import FilterCreate
from app.services.filter_service import save_filter
from app.core.security import get_current_user

router = APIRouter(
    prefix="/filters",
    tags=["filters"],
)

@router.post("")
def upsert_filter(
    payload: FilterCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user),
):
    return save_filter(
        db=db,
        user_id=current_user.id,
        payload=payload,
    )
