from pydantic import BaseModel

class ProductCreateRequest(BaseModel):
    product_name: str
    category_id: int

class ProductCreateResponse(BaseModel):
    id: int
