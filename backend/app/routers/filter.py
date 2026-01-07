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
    db: Session = Depends(get_db),
):
    # 🔽 仮のユーザーID（あとで認証実装時に差し替え）
    user_id = 1

    return save_filter(
        db=db,
        user_id=user_id,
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
    db: Session = Depends(get_db),
):
    # 🔽 仮のユーザーID（あとで認証実装時に差し替え）
    user_id = 1

    filters = get_user_filters(
        db=db,
        user_id=user_id,
    )

    return {
        "filters": filters
    }
