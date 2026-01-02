from pydantic import BaseModel, Field
from typing import Optional


class ProductCreateRequest(BaseModel):
    product_name: str = Field(..., min_length=1)
    category_id: int


class ProductCreateResponse(BaseModel):
    id: int
    product_name: str
    category_id: int

    class Config:
        from_attributes = True
