from sqlalchemy.orm import Session

from app.models.product import Product, ProductImage
from app.models.user_product import UserProduct



def get_products_by_user(db: Session, user_id: int):
    results = (
        db.query(
            Product.id,
            Product.product_name,
            ProductImage.front_image_url,
        )
        .join(UserProduct, UserProduct.product_id == Product.id)
        .outerjoin(ProductImage, ProductImage.product_id == Product.id)
        .filter(UserProduct.user_id == user_id)
        .order_by(UserProduct.created_at.desc())
        .all()
    )

    return [
        {
            "id": r.id,
            "product_name": r.product_name,
            "front_image_url": r.front_image_url,
        }
        for r in results
    ]
