from fastapi import APIRouter
from app.schemas.ingredient_analysis import (
    OCRRequest,
    ProductNameOCRResponse,
    IngredientOCRResponse,
    NutritionOCRResponse,
)
from app.services.ocr_service import (
    ocr_product_name,
    ocr_ingredients,
    ocr_nutrition, 
)

router = APIRouter(prefix="/ai/ocr", tags=["ai"])

# 画像から商品名をOCRするAPI
@router.post(
    "/product-name",
    response_model=ProductNameOCRResponse,
)
async def product_name_ocr(payload: OCRRequest):
    return await ocr_product_name(payload.image_url)

# 画像から原材料テキストOCRするAPI
@router.post(
    "/ingredients",
    response_model=IngredientOCRResponse,
)
async def ingredients_ocr(payload: OCRRequest):
    return await ocr_ingredients(payload.image_url)

@router.post("/nutrition", response_model=NutritionOCRResponse)
async def nutrition_ocr(payload: OCRRequest):
    return await ocr_nutrition(payload.image_url)
