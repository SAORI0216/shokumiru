# AIで判定してDBに保存する“中身”
from sqlalchemy.orm import Session

from app.ai.analyzer import analyze_ingredients
from app.models.product_tags import ProductTag


def analyze_and_save_product_tags(
    *,
    db: Session,
    product_id: int,
    ingredients_text: str,
    claims_text: str | None = None,
) -> ProductTag:
    print("START analyze_and_save_product_tags")
    """
    原材料テキストをAI解析し、product_tagsに保存する
    本番API・バッチ・debug_run から共通で呼ばれる中核ロジック
    """

    # 1. AI解析
    print("START analyze_ingredients")
    result = analyze_ingredients(
        raw_text=ingredients_text,
        claims_text=claims_text,
    )
    print("END analyze_ingredients")

    # 2. 既存データがあれば削除（再解析対応）
    print("DELETE old product_tags")
    db.query(ProductTag).filter(
        ProductTag.product_id == product_id
    ).delete()

    # 3. ORMオブジェクト生成
    print("CREATE ProductTag object")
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

        restriction_vegan=result["restriction_vegan"],
        restriction_glutenfree=result["restriction_glutenfree"],

        nutrient_low_carb=result["nutrient_low_carb"],
        nutrient_low_fat=result["nutrient_low_fat"],
        nutrient_high_protein=result["nutrient_high_protein"],
        nutrient_low_calorie=result["nutrient_low_calorie"],

        avoidance_sodium_nitrite=result["avoidance_sodium_nitrite"],
        avoidance_artificial_sweeteners=result["avoidance_artificial_sweeteners"],
        avoidance_synthetic_colorings=result["avoidance_synthetic_colorings"],
        avoidance_preservatives=result["avoidance_preservatives"],
    )

    # 4. 保存
    print("DB COMMIT")
    db.add(tag)
    db.commit()
    db.refresh(tag)

    print("END analyze_and_save_product_tags")
    return tag
