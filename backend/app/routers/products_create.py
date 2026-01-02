from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.products_create import Product
from app.schemas.products_create import (
    ProductCreateRequest,
    ProductCreateResponse,
)

router = APIRouter(prefix="/products", tags=["products"])


@router.post("", response_model=ProductCreateResponse)
def create_product(
    body: ProductCreateRequest,
    db: Session = Depends(get_db),
):
    product = Product(
        product_name=body.product_name,
        category_id=body.category_id,
    )

    db.add(product)
    db.commit()
    db.refresh(product)

    return product