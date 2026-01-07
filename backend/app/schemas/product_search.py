from pydantic import BaseModel

class ProductResponse(BaseModel):
    id: int
    product_name: str
    front_image_url: str | None

    class Config:
        orm_mode = True
