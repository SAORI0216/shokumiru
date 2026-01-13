from sqlalchemy.orm import Session, joinedload
from fastapi import HTTPException

from app.models.product import Product
from app.models.product_tags import ProductTag
from app.schemas.product import ProductDetailResponse

ALLERGEN_LABELS = {
    "allergen_egg": ("egg", "たまご"),
    "allergen_milk": ("milk", "乳"),
    "allergen_wheat": ("wheat", "小麦"),
    "allergen_buckwheat": ("buckwheat", "そば"),
    "allergen_peanut": ("peanut", "落花生"),
    "allergen_walnut": ("walnut", "くるみ"),
    "allergen_shrimp": ("shrimp", "えび"),
    "allergen_crab": ("crab", "かに"),
}

def build_features(tag: ProductTag) -> dict[str, bool]:
    features: dict[str, bool] = {}

    for column in tag.__table__.columns:
        name = column.name

         # restriction / nutrient は true のときだけ
        if name.startswith(("restriction_", "nutrient_")):
            if getattr(tag, name):
                key = (
                    name
                    .replace("restriction_", "")
                    .replace("nutrient_", "")
                )
                features[key] = True

        # avoidance は false のときだけ（＝不使用）
        elif name.startswith("avoidance_"):
            if not getattr(tag, name):
                key = name.replace("avoidance_", "")
                features[key] = False

    return features

def build_allergens(tag: ProductTag) -> list[dict]:
    allergens = []

    for column_name, (key, label) in ALLERGEN_LABELS.items():
        if getattr(tag, column_name):
            allergens.append({
                "key": key,
                "label": label,
            })
    return allergens

def get_product_detail(db: Session, product_id: int) -> ProductDetailResponse:
    product = (
        db.query(Product)
        .options(
            joinedload(Product.tags),
            joinedload(Product.ingredients),
            joinedload(Product.image)
        )
        .filter(Product.id == product_id)
        .first()
    )
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    tag = product.tags
    ingredients = product.ingredients
    image_url = None
    if product.image:
        image_url = product.image.front_image_url if product.image else None

    return ProductDetailResponse(
        id=product.id,
        name=product.product_name,
        imageUrl=image_url,
        features=build_features(tag) if tag else {},
        allergens=build_allergens(tag) if tag else [],
        ingredientsText=ingredients.ingredients_text if ingredients else "",
        nutritionText=ingredients.nutrition_text if ingredients else "",
        aiSummary=ingredients.ai_summary if ingredients else None,
    )