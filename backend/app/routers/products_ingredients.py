from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.product import ProductIngredient

router = APIRouter(prefix="/products", tags=["ingredients"])

@router.post("/{product_id}/ingredients")
def create_ingredients(
    product_id: int,
    body: dict,
    db: Session = Depends(get_db),
):
    ingredient = ProductIngredient(
        product_id=product_id,
        ingredients_text=body.get("ingredients_text"),
        nutrition_text=body.get("nutrition_text"),
    )
    db.add(ingredient)
    db.commit()
    return {"status": "ok"}
