from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.filter import (
    FilterCreate,
    UserFilterListResponse,
)
from app.services.filter_service import (
    save_filter,
    get_user_filters,
)
from app.auth.dependencies import get_current_user
from app.models.user import User

router = APIRouter(
    prefix="/filters",
    tags=["filters"],
)

# =========================
# POST /filters
# UPSERT（作成 or 更新）
# =========================
@router.post("/")
def upsert_filter(
    payload: FilterCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return save_filter(
        db=db,
        user_id=current_user.id,
        payload=payload,
    )


# =========================
# GET /filters
# ユーザーのフィルタ一覧取得
# =========================
@router.get(
    "/",
    response_model=UserFilterListResponse,
)
def get_filters(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    filters = get_user_filters(
        db=db,
        user_id=current_user.id,
    )

    return {
        "filters": filters
    }
