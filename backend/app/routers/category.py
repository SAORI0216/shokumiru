from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.category import CategoryProductsResponse
from app.services.category_service import get_products_by_category

router = APIRouter(
    prefix="/categories",
    tags=["categories"]
)

@router.get("/{category_id}",response_model=CategoryProductsResponse)
def get_category_products(
    category_id: int,
    db: Session = Depends(get_db)
):
    return get_products_by_category(db, category_id)

