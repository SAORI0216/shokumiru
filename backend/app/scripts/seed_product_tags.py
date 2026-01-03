from sqlalchemy.orm import Session
from app.models.product import Product
from app.models.product_tags import ProductTag

def seed_product_tags(db: Session):
    product_tags = {
        "美味しい無添加レトルトカレー": {
            "allergen_egg": False,
            "allergen_milk": False,
            "allergen_wheat": True,
            "allergen_buckwheat": False,
            "allergen_peanut": False,
            "allergen_walnut": False,
            "allergen_shrimp": False,
            "allergen_crab": False,
            "restriction_vegan": False,
            "restriction_glutenfree": False,
            "nutrient_low_carb": False,
            "nutrient_low_fat": False,
            "nutrient_high_protein": False,
            "nutrient_low_calorie": False,
            "avoidance_sodium_nitrite": False,
            "avoidance_artificial_sweeteners": False,
            "avoidance_synthetic_colorings": False,
            "avoidance_preservatives": False,
        },
        "国産野菜のこくうまシチュー":{
            "allergen_egg": False,
            "allergen_milk": True,
            "allergen_wheat": True,
            "allergen_buckwheat": False,
            "allergen_peanut": False,
            "allergen_walnut": False,
            "allergen_shrimp": False,
            "allergen_crab": False,
            "restriction_vegan": False,
            "restriction_glutenfree": False,
            "nutrient_low_carb": True,
            "nutrient_low_fat": False,
            "nutrient_high_protein": False,
            "nutrient_low_calorie": True,
            "avoidance_sodium_nitrite": False,
            "avoidance_artificial_sweeteners": False,
            "avoidance_synthetic_colorings": False,
            "avoidance_preservatives": False,
        },
        "無添加お豆グラタン":{
            "allergen_egg": False,
            "allergen_milk": False,
            "allergen_wheat": True,
            "allergen_buckwheat": False,
            "allergen_peanut": False,
            "allergen_walnut": False,
            "allergen_shrimp": False,
            "allergen_crab": False,
            "restriction_vegan": False,
            "restriction_glutenfree": False,
            "nutrient_low_carb": False,
            "nutrient_low_fat": False,
            "nutrient_high_protein": False,
            "nutrient_low_calorie": False,
            "avoidance_sodium_nitrite": False,
            "avoidance_artificial_sweeteners": False,
            "avoidance_synthetic_colorings": False,
            "avoidance_preservatives": False,
        },
        "美味しい肉まん":{
            "allergen_egg": False,
            "allergen_milk": False,
            "allergen_wheat": True,
            "allergen_buckwheat": False,
            "allergen_peanut": False,
            "allergen_walnut": False,
            "allergen_shrimp": False,
            "allergen_crab": False,
            "restriction_vegan": False,
            "restriction_glutenfree": False,
            "nutrient_low_carb": False,
            "nutrient_low_fat": False,
            "nutrient_high_protein": False,
            "nutrient_low_calorie": False,
            "avoidance_sodium_nitrite": False,
            "avoidance_artificial_sweeteners": False,
            "avoidance_synthetic_colorings": False,
            "avoidance_preservatives": False,
        },
        "脂肪分ゼロ濃厚抹茶アイス":{
            "allergen_egg": False,
            "allergen_milk": True,
            "allergen_wheat": False,
            "allergen_buckwheat": False,
            "allergen_peanut": False,
            "allergen_walnut": False,
            "allergen_shrimp": False,
            "allergen_crab": False,
            "restriction_vegan": False,
            "restriction_glutenfree": False,
            "nutrient_low_carb": False,
            "nutrient_low_fat": True,
            "nutrient_high_protein": False,
            "nutrient_low_calorie": True,
            "avoidance_sodium_nitrite": False,
            "avoidance_artificial_sweeteners": False,
            "avoidance_synthetic_colorings": False,
            "avoidance_preservatives": False,
        },
    }

    for product_name, tag_data in product_tags.items():
        product = db.query(Product).filter(
            Product.product_name == product_name
        ).first()

        if not product:
            print(f"❌ {product_name} が見つかりません")
            continue

        exists = db.query(ProductTag).filter(
            ProductTag.product_id == product.id
        ).first()

        if exists:
            print(f"⚠️ {product_name} の product_tags は既に存在するためスキップします")
            continue

        tag = ProductTag(
            product_id=product.id,
            **tag_data
        )
        db.add(tag)
        print(f"✅ {product_name} のproduct_tagsをシードしました")

    db.commit()