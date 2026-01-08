from pydantic import BaseModel

class ProductImages(BaseModel):
    front: str
    back: str

class ProductCreateRequest(BaseModel):
    product_name: str
    category_id: int
    ingredients_text: str
    images: ProductImages
