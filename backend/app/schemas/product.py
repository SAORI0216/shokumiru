from pydantic import BaseModel
from typing import Dict

class Allergen(BaseModel):
    key: str
    label: str

class ProductDetailResponse(BaseModel):
    id: int
    name: str
    imageUrl: str | None
    allergens: list[Allergen]
    features: Dict[str, bool]
    ingredientsText: str
    nutritionText: str | None = None
    aiSummary: str | None

    class Config:
        from_attributes = True