
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.product import Product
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
    try:
        product = Product(
            product_name=body.product_name,
            category_id=body.category_id,
        )

        db.add(product)
        db.commit()
        db.refresh(product)

        return {"id": product.id}

    except Exception as e:
        db.rollback()
        print(e)
        raise HTTPException(
            status_code=500,
            detail="Product creation failed"
        )
