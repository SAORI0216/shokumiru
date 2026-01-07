from fastapi import APIRouter, HTTPException
from app.schemas.ingredient_analysis import (
    IngredientClassifyRequest,
    IngredientClassifyResponse,
)
from app.schemas.category_analysis import (
    CategoryClassifyRequest,
    CategoryClassifyResponse,
)
from app.services.ingredient_classify_service import classify_ingredients
from app.services.category_classify_service import classify_category

router = APIRouter(prefix="/ai", tags=["ai"])

# 原材料テキストからbooleanタグ分類するAPI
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
        return IngredientClassifyResponse()


# 商品名からカテゴリを分類するAPI
@router.post(
    "/category/classify",
    response_model=CategoryClassifyResponse,
)
async def classify_category_api(
    payload: CategoryClassifyRequest,
):
    return await classify_category(
        product_name=payload.product_name,
    )