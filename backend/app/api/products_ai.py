from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.ai.service import analyze_and_save_product_tags
from app.models.product_tags import ProductTag
from app.schemas.product_tags import ProductTagsResponse
from app.schemas.ai import AnalyzeRequest

router = APIRouter(prefix="/products", tags=["products-ai"])

# AI解析してDBに保存
@router.post("/{product_id}/ai/analyze")
def analyze_product_ai(
    print("POST /ai/analyze called")
    product_id: int,
    body: AnalyzeRequest,
    db: Session = Depends(get_db),
):
    analyze_and_save_product_tags(
        db=db,
        product_id=product_id,
        ingredients_text=ingredients_text,
        claims_text=claims_text,
    )
    print("AI RESULT:", result)
    return {"status": "ok"}


# AI判定結果を取得
@router.get("/{product_id}/tags", response_model=ProductTagsResponse)
def get_product_tags(product_id: int, db: Session = Depends(get_db)):
    tag = db.query(ProductTag)\
        .filter(ProductTag.product_id == product_id)\
        .first()

    if not tag:
        raise HTTPException(
            status_code=404,
            detail="AI analysis not found for this product"
        )

    return tag
