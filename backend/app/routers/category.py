from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.category_service import get_products_by_category_with_filter

router = APIRouter(prefix="/categories", tags=["categories"])

@router.get("/{category_id}/products")
def get_products(
    category_id: int,
    filter_id: int | None = Query(None),
    db: Session = Depends(get_db),
):
    return get_products_by_category_with_filter(
        db=db,
        category_id=category_id,
        filter_id=filter_id,
    )
