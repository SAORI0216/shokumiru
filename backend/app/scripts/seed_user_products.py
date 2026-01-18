from sqlalchemy.orm import Session
from app.models.user import User
from app.models.user_product import UserProduct
from app.models.product import Product

def seed_user_products(db: Session):
    seed_data = {
        "YrsBHvJHRDcn4f0tQUXOxTTkQDY2":[
            "美味しい無添加レトルトカレー",
            "国産野菜のこくうまシチュー",
            "無添加お豆グラタン",
            "バジルレモンサラダチキン",
            "こんにゃく麺の濃厚味噌ラーメン",
            "大豆ミートのヴィーガンパスタソース",
            "脂肪分ゼロ濃厚抹茶アイス",
            "クリームたっぷりロカボシュークリーム",
            "プロテイングミ",
            "お豆腐やさんが作ったとうふドーナツ",
            "はちみつギリシャヨーグルト",
        ],
        "KyDiz2GfNUW5ua4zARc7lqDYOXB2":[
            "美味しい肉まん",
            "もちもちお米の平麺ベトナムフォー",
            "ヘルシーおからクッキー",
            "しっとりアーモンドパウンドケーキ",
            "豆乳たっぷりチョコレート",
            "きなこと大豆のどら焼き",
            "ぶどうジュース",
            "もっちり米粉パン",
        ],
    }

    for firebase_uid,product_names in seed_data.items():
        user = (
            db.query(User)
            .filter(User.firebase_uid == firebase_uid)
            .first()
        )
        if not user:
            print(f"⚠️ user が見つかりません: {firebase_uid}")
            continue
        for product_name in product_names:
            product = (
                db.query(Product)
                .filter(Product.product_name == product_name)
                .first()
            )
            if not product:
                print(f"⚠️ product が見つかりません: {product_name}")
                continue
            exist = (
                db.query(UserProduct)
                .filter(
                    UserProduct.user_id == user.id,
                    UserProduct.product_id == product.id,
                )
                .first()
            )
            if exist:
                print(f"⚠️ 既に存在: {firebase_uid} × {product_name}")
                continue

            record = UserProduct(
                user_id=user.id,
                product_id=product.id,
            )
            db.add(record)
            print(f"✅ 追加: {firebase_uid} × {product_name}")
    
    db.commit()
    print("🎉 user_products のシーディング完了")