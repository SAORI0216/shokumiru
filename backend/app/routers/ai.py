from fastapi import APIRouter, HTTPException
from schemas.ingredient_analysis import (
    IngredientClassifyRequest,
    IngredientClassifyResponse,
)
from services.ingredient_classify_service import classify_ingredients

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post(
    "/classify",
    response_model=IngredientClassifyResponse,
)
async def classify(
    payload: IngredientClassifyRequest,
):
    try:
        result = await classify_ingredients(payload.ingredients_text)
        return result
    except Exception as e:
        # UX優先：AI失敗でも落とさない
        return IngredientClassifyResponse()
