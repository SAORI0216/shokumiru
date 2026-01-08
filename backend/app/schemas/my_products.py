from pydantic import BaseModel
from typing import List, Optional

class ProductItem(BaseModel):
    id: int
    product_name: str
    front_image_url: Optional[str]

class MyProductsResponse(BaseModel):
    products: List[ProductItem]