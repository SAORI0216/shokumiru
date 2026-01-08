from sqlalchemy.orm import Session
from sqlalchemy import and_
from app.models.product import Product
from app.models.product_tags import ProductTag
from app.models.filter import UserFilter

def get_products_by_category_with_filter(
    db: Session,
    category_id: int,
    filter_id: int | None,
):
    query = (
        db.query(Product)
        .join(ProductTag)
        .filter(Product.category_id == category_id)
    )

    if filter_id:
        user_filter = (
            db.query(UserFilter)
            .filter(UserFilter.id == filter_id)
            .first()
        )
        if not user_filter:
            return {"category_id": category_id, "products": []}

        conditions = []

        # ===== アレルギー（避ける）=====
        allergen_map = {
            "egg": "allergen_egg",
            "milk": "allergen_milk",
            "wheat": "allergen_wheat",
            "buckwheat": "allergen_buckwheat",
            "peanut": "allergen_peanut",
            "walnut": "allergen_walnut",
            "shrimp": "allergen_shrimp",
            "crab": "allergen_crab",
        }

        for uf_col, pt_col in allergen_map.items():
            if getattr(user_filter, uf_col):
                conditions.append(getattr(ProductTag, pt_col) == False)

        # ===== 添加物（避ける）=====
        additive_map = {
            "sodium_nitrite": "avoidance_sodium_nitrite",
            "artificial_sweeteners": "avoidance_artificial_sweeteners",
            "synthetic_colorings": "avoidance_synthetic_colorings",
            "preservatives": "avoidance_preservatives",
        }

        for uf_col, pt_col in additive_map.items():
            if getattr(user_filter, uf_col):
                conditions.append(getattr(ProductTag, pt_col) == False)

        # ===== 制限・栄養（必須）=====
        required_map = {
            "vegan": "restriction_vegan",
            "glutenfree": "restriction_glutenfree",
            "low_carb": "nutrient_low_carb",
            "low_fat": "nutrient_low_fat",
            "high_protein": "nutrient_high_protein",
            "low_calorie": "nutrient_low_calorie",
        }

        for uf_col, pt_col in required_map.items():
            if getattr(user_filter, uf_col):
                conditions.append(getattr(ProductTag, pt_col) == True)

        if conditions:
            query = query.filter(and_(*conditions))

    products = query.all()

    return {
        "category_id": category_id,
        "products": [
            {
                "id": p.id,
                "product_name": p.product_name,
                "front_image_url": p.image.front_image_url if p.image else None,
            }
            for p in products
        ],
    }
