from pydantic import BaseModel

class CategoryClassifyRequest(BaseModel):
    product_name: str

class CategoryClassifyResponse(BaseModel):
    category_id: int | None = None
    confidence: float | None = None
