from sqlalchemy.orm import Session
from app.models.product import Product
from app.models.product import ProductImage

def get_products_by_category(db: Session, category_id: int):
    products = (
        db.query(Product)
        .filter(Product.category_id == category_id)
        .all()
    )

    result = []
    for product in products:
        image = product.image
        result.append({
            "id": product.id,
            "product_name":product.product_name,
            "front_image_url": image.front_image_url if image else None
        })
    
    return{
        "category_id": category_id,
        "products": result
    }

