from sqlalchemy.orm import Session
from app.models.product import Product
from app.models.category import Category

def seed_products(db: Session):
    processed_food = db.query(Category).filter(Category.category_name == "お惣菜（レトルト・缶詰など）").first()
    sweets = db.query(Category).filter(Category.category_name == "スイーツ・お菓子").first()
    drink = db.query(Category).filter(Category.category_name == "飲料").first()
    grain = db.query(Category).filter(Category.category_name == "パン・シリアル・穀物").first()


    if not processed_food or not sweets:
        raise ValueError("❌ Category が見つかりません。categories の seed を確認してください")
    
    #既に存在するproduct_nameを取得
    existing_names = {
        name for (name,) in db.query(Product.product_name).all()
    }
    seed_data = [
        ("美味しい無添加レトルトカレー", processed_food.id),
        ("国産野菜のこくうまシチュー", processed_food.id),
        ("無添加お豆グラタン", processed_food.id),
        ("美味しい肉まん", processed_food.id),
        ("バジルレモンサラダチキン", processed_food.id),
        ("こんにゃく麺の濃厚味噌ラーメン", processed_food.id),
        ("もちもちお米の平麺ベトナムフォー", processed_food.id),
        ("大豆ミートのヴィーガンパスタソース", processed_food.id),

        ("脂肪分ゼロ濃厚抹茶アイス", sweets.id),
        ("クリームたっぷりロカボシュークリーム", sweets.id),
        ("ヘルシーおからクッキー", sweets.id),
        ("しっとりアーモンドパウンドケーキ", sweets.id),
        ("豆乳たっぷりチョコレート", sweets.id),
        ("プロテイングミ", sweets.id),
        ("お豆腐やさんが作ったとうふドーナツ", sweets.id),
        ("はちみつギリシャヨーグルト", sweets.id),
        ("きなこと大豆のどら焼き", sweets.id),

        ("ぶどうジュース", drink.id),

        ("もっちり米粉パン", grain.id),
    ]
    
    products = []
    skipped = 0

    for name, category_id in seed_data:
        if name in existing_names:
            skipped += 1
            continue

        products.append(
            Product(
                product_name=name,
                category_id=category_id,
            )
        )
    
    if products:
        db.add_all(products)
        db.commit()

    print(f"✅ products 追加: {len(products)} 件 / スキップ: {skipped} 件")
