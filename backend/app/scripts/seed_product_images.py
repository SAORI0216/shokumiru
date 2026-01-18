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
            "バジルレモンサラダチキン",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fchicken_front.jpg?alt=media&token=df271423-7258-4b39-b522-5e67ba8741ef",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fchicken_back.jpg?alt=media&token=7f8d03a9-34dc-4834-88b6-f6f04e554d71",
        ),
        (
            "こんにゃく麺の濃厚味噌ラーメン",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Framen_front.jpg?alt=media&token=f924db17-7237-4b48-8444-0d459083b86c",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Framen_back.jpg?alt=media&token=f88006d8-9399-40eb-b7f3-742ce2204fc1",
        ),
        (
            "もちもちお米の平麺ベトナムフォー",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fpho_front.jpg?alt=media&token=a6892b6a-e7f3-4b1b-8b60-fd088c44af22",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fpho_back.jpg?alt=media&token=2de163fd-40b9-4655-a131-2f0d2d921757",
        ),
        (
            "大豆ミートのヴィーガンパスタソース",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fpastasauce_front.jpg?alt=media&token=e4490b4c-b476-443a-b1ea-b73d2c66ca4a",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fpastasauce_back.jpg?alt=media&token=59955d2b-4356-42ed-a8ec-b5e73009486c",
        ),
        (
            "脂肪分ゼロ濃厚抹茶アイス",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Ficecream_front.jpg?alt=media&token=08eda88a-37ca-4b12-bd1c-e5bb4a5889d6",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Ficecream_back.jpg?alt=media&token=b28e04ee-3480-4626-bf40-77d2e63761a4",
        ),
        (
            "クリームたっぷりロカボシュークリーム",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fcreampuff_fromt.jpg?alt=media&token=58c3dd0a-ea34-4f95-97a6-bcc041b527dd",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fcreampuff_back.jpg?alt=media&token=a492f989-8739-48a1-b27a-cc670b22f1f3",
        ),
        (
            "ヘルシーおからクッキー",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fcookie_front.jpg?alt=media&token=2c3a547e-8ea7-4ad8-86d4-af0213eb09ac",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fcookie_back.jpg?alt=media&token=9c20abd1-467b-4ec5-9855-5a0c7969cc10",
        ),
        (
            "しっとりアーモンドパウンドケーキ",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fcake_front.jpg?alt=media&token=4727ecc3-4628-469b-8956-0076643f16c5",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fcake_back.png?alt=media&token=3a4fa73f-0ab4-48d5-9c21-d0c80cf145cc",
        ),
        (
            "豆乳たっぷりチョコレート",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fchocolate_front.jpg?alt=media&token=6068eddf-cd67-4bf4-88a0-2da090120fab",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fchocolate_back.png?alt=media&token=e96a43ec-1ea0-4385-a427-fa2207aa42f1",
        ),
        (
            "プロテイングミ",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fgummy_front.jpg?alt=media&token=31258962-f2ad-4137-ad33-4e568c1b783a",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fgummy_back.png?alt=media&token=83dea5a9-3c76-4806-8a86-b2a460a2bf8e",
        ),
        (
            "お豆腐やさんが作ったとうふドーナツ",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fdonut_front.jpg?alt=media&token=edb7305a-c735-4212-b509-460710b1481d",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fdonut_back.png?alt=media&token=bfb46cc3-1e07-4008-a53f-5db642c02679",
        ),
        (
            "はちみつギリシャヨーグルト",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fyogurt_front.jpg?alt=media&token=702cf11d-39d3-43d5-8e3a-b7fc8ecdcb3f",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fyogurt_back.png?alt=media&token=431004ea-81e4-4d5f-b29f-f1492c795f47",
        ),
        (
            "きなこと大豆のどら焼き",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fdorayaki_front.jpg?alt=media&token=669ed55e-da79-4a4e-91e7-7725dd20a636",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fdorayaki_back.png?alt=media&token=58643d44-c36e-4f7e-88df-eaafe42a92f9",
        ),
        (
            "ぶどうジュース",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fjuice_front.png?alt=media&token=f3a4c850-01eb-468f-958e-fa89dd268d2b",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fjuice_back.png?alt=media&token=465e9dba-4a7a-4d0c-9adf-a50bf6452194",
        ),
        (
            "もっちり米粉パン",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fpan_front.jpg?alt=media&token=1ad65bc6-9516-4c8a-8be9-d54d66b00a33",
            "https://firebasestorage.googleapis.com/v0/b/teamb-finalproject.firebasestorage.app/o/product-images%2Fpan_back.png?alt=media&token=9598e89f-4bd7-4ead-ac1b-14a5c43d995a",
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
