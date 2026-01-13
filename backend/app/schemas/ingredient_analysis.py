from pydantic import BaseModel
from typing import List, Dict, Optional


class IngredientClassifyRequest(BaseModel):
    ingredients_text: str


class IngredientClassifyResponse(BaseModel):
    ingredients: List[str] = []
    tags: Dict[str, bool] = {}
    summary: Optional[str] = None


class OCRRequest(BaseModel):
    image_url: str

#表面用
class ProductNameOCRResponse(BaseModel):
    product_name: Optional[str] = None

#裏面用
class IngredientOCRResponse(BaseModel):
    ingredients_text: Optional[str] = None

class NutritionOCRResponse(BaseModel):
    nutrition_text: str | None = None