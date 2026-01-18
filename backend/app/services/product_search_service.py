from sqlalchemy.orm import Session, joinedload
from app.models.product import Product

def search_products_by_name(db: Session, keyword: str):
    products = (
        db.query(Product)
        .options(joinedload(Product.image))
        .filter(Product.product_name.ilike(f"%{keyword}%"))
        .all()
    )

    result = []
    for p in products:
        result.append({
            "id": p.id,
            "product_name": p.product_name,
            "front_image_url": p.image.front_image_url if p.image else None
        })

    return result
