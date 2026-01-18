from sqlalchemy.orm import Session

from app.ai.analyzer import analyze_ingredients
from app.models.product_tags import ProductTag
from app.models.product import ProductIngredient
from app.ai.nutrition_parser import (
    parse_nutrition_text,
    nutrition_flags_from_values,
)

def vegan_from_confidence(confidence: str) -> bool:
    return confidence in ("high", "medium")


def analyze_and_save_product_tags(
    *,
    db: Session,
    product_id: int,
) -> ProductTag:
    print("START analyze_and_save_product_tags")

    ingredient = (
        db.query(ProductIngredient)
        .filter(ProductIngredient.product_id == product_id)
        .first()
    )
    if not ingredient:
        raise ValueError("ProductIngredient not found")

    result = analyze_ingredients(
        raw_text=ingredient.ingredients_text,
        claims_text="",
    )

    vegan_confidence = result.get("restriction_vegan_confidence", "unknown")
    restriction_vegan = vegan_from_confidence(vegan_confidence)


    db.query(ProductTag).filter(
        ProductTag.product_id == product_id
    ).delete()

    nutrition_flags = {
        "nutrient_low_carb": False,
        "nutrient_low_fat": False,
        "nutrient_high_protein": False,
        "nutrient_low_calorie": False,
    }

    if ingredient.nutrition_text:
        values = parse_nutrition_text(ingredient.nutrition_text)
        nutrition_flags = nutrition_flags_from_values(values)

    tag = ProductTag(
        product_id=product_id,

        allergen_egg=result["allergen_egg"],
        allergen_milk=result["allergen_milk"],
        allergen_wheat=result["allergen_wheat"],
        allergen_buckwheat=result["allergen_buckwheat"],
        allergen_peanut=result["allergen_peanut"],
        allergen_walnut=result["allergen_walnut"],
        allergen_shrimp=result["allergen_shrimp"],
        allergen_crab=result["allergen_crab"],

        restriction_vegan=restriction_vegan,
        restriction_glutenfree=result["restriction_glutenfree"],

        nutrient_low_carb=nutrition_flags["nutrient_low_carb"],
        nutrient_low_fat=nutrition_flags["nutrient_low_fat"],
        nutrient_high_protein=nutrition_flags["nutrient_high_protein"],
        nutrient_low_calorie=nutrition_flags["nutrient_low_calorie"],

        avoidance_sodium_nitrite=result["avoidance_sodium_nitrite"],
        avoidance_artificial_sweeteners=result["avoidance_artificial_sweeteners"],
        avoidance_synthetic_colorings=result["avoidance_synthetic_colorings"],
        avoidance_preservatives=result["avoidance_preservatives"],
    )

    db.add(tag)

    ingredient.ai_summary = result.get("ai_summary") or \
        "原材料表示から、商品の特徴を推測した参考情報です。"

    db.commit()
    return tag
