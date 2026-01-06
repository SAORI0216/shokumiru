from fastapi import APIRouter
from schemas.ingredient_analysis import (
    OCRRequest,
    ProductNameOCRResponse,
    IngredientOCRResponse,
)
from services.ocr_service import (
    ocr_product_name,
    ocr_ingredients,
)

router = APIRouter(prefix="/ai/ocr", tags=["ai"])


@router.post(
    "/product-name",
    response_model=ProductNameOCRResponse,
)
async def product_name_ocr(payload: OCRRequest):
    return await ocr_product_name(payload.image_url)


@router.post(
    "/ingredients",
    response_model=IngredientOCRResponse,
)
async def ingredients_ocr(payload: OCRRequest):
    return await ocr_ingredients(payload.image_url)
