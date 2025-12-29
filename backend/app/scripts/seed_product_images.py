from sqlalchemy.orm import Session
from app.models.product import Product
from app.models.product import ProductImage

def seed_product_images(db: Session):
    products = [
        (
            "美味しい無添加レトルトカレー",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fcurry_front.jpg?alt=media&token=2018cab6-fdc0-482d-987d-a1c6213e6cb4",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fcurry_back.jpg?alt=media&token=c2ea58b4-e5d5-4073-8ad6-fd3024c67fd0",
        ),
        (
            "国産野菜のこくうまシチュー",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fstew_front.jpg?alt=media&token=9bdf38fd-3db3-45ec-bc4d-6f262cd0baa0",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fstew_back.jpg?alt=media&token=b56314bb-17ec-41d6-af8c-73e166cb29a6",
        ),
        (
            "無添加お豆グラタン",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fgratin_front.jpg?alt=media&token=09305cc3-26d9-44a7-ad7b-435a812479d8",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fgratin_back.jpg?alt=media&token=ef8f5025-18e4-4221-8693-2041623742d9",
        ),
        (
            "美味しい肉まん",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fporkbun_front.jpg?alt=media&token=49a69ed9-d0af-40d1-a80e-d67521eef5c8",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fporkbun_back.jpg?alt=media&token=8d3a16dd-fe80-456d-9c1a-1551c7740496",
        ),
        (
            "脂肪分ゼロ濃厚抹茶アイス",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Ficecream_front.jpg?alt=media&token=08eda88a-37ca-4b12-bd1c-e5bb4a5889d6",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Ficecream_back.jpg?alt=media&token=b28e04ee-3480-4626-bf40-77d2e63761a4",
        ),
    ]

    images = []

    for name, front_url, back_url in products:
        product = db.query(Product).filter(Product.product_name == name).first()
        if not product:
            continue

        exists = db.query(ProductImage).filter(
            ProductImage.product_id == product.id
        ).first()

        if exists:
            print(f"⚠️ {name} の product_image はすでに存在するためスキップ")
            continue

        images.append(
            ProductImage(
                product_id=product.id,
                front_image_url=front_url,
                back_image_url=back_url,
            )
        )

    if not images:
        print("⚠️ product_images の追加対象がありません")
        return

    db.add_all(images)
    db.commit()

    print(f"✅ product_images を {len(images)} 件シードしました")
