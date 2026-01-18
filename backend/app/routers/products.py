from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.product import ProductDetailResponse
from app.services.product_service import get_product_detail

router = APIRouter(
    prefix="/products",
    tags=["products"],
)

@router.get("/{product_id}",response_model=ProductDetailResponse)
def get_product(
    product_id: int, db: Session = Depends(get_db)
):
    return get_product_detail(db, product_id)