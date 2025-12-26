from app.schemas.ai import AnalyzeRequest
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.ai.service import analyze_and_save_product_tags
from app.models.product_tags import ProductTag
from app.schemas.product_tags import ProductTagsResponse

router = APIRouter(prefix="/products", tags=["products-ai"])

# AI解析してDBに保存
@router.post("/{product_id}/ai/analyze")
def analyze_product_ai(
    product_id: int,
    body: AnalyzeRequest,
    db: Session = Depends(get_db),
):
    analyze_and_save_product_tags(
        db=db,
        product_id=product_id,
        ingredients_text=body.ingredients_text,
        claims_text=body.claims_text,    
    )
    return {"status": "ok"}


# AI判定結果を取得
@router.get("/{product_id}/tags", response_model=ProductTagsResponse)
def get_product_tags(product_id: int, db: Session = Depends(get_db)):
    tag = db.query(ProductTag)\
        .filter(ProductTag.product_id == product_id)\
        .first()

    if not tag:
        raise HTTPException(status_code=404, detail="AI analysis not found")

    return {
        "allergens": {
            "egg": tag.allergen_egg,
            "milk": tag.allergen_milk,
            "wheat": tag.allergen_wheat,
            "buckwheat": tag.allergen_buckwheat,
            "peanut": tag.allergen_peanut,
            "walnut": tag.allergen_walnut,
            "shrimp": tag.allergen_shrimp,
            "crab": tag.allergen_crab,
        },
        "restrictions": {
            "vegan": tag.restriction_vegan,
            "glutenfree": tag.restriction_glutenfree,
        },
        "nutrients": {
            "low_carb": tag.nutrient_low_carb,
            "low_fat": tag.nutrient_low_fat,
            "high_protein": tag.nutrient_high_protein,
            "low_calorie": tag.nutrient_low_calorie,
        },
        "avoidances": {
            "sodium_nitrite": tag.avoidance_sodium_nitrite,
            "artificial_sweeteners": tag.avoidance_artificial_sweeteners,
            "synthetic_colorings": tag.avoidance_synthetic_colorings,
            "preservatives": tag.avoidance_preservatives,
        }
    }

