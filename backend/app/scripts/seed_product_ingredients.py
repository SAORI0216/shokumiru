from sqlalchemy.orm import Session
from app.models.product import Product
from app.models.product import ProductIngredient

def seed_product_ingredients(db: Session):
    products_data = {
        "美味しい無添加レトルトカレー":{
            "ingredients_text":"""野菜（玉ねぎ（国産）、じゃがいも、にんじん）、鶏肉、カレールウ（小麦粉、食用油脂（牛脂）、カレー粉、砂糖、食塩、バナナパウダー、りんごピューレ）、炒め玉ねぎ、トマトペースト、ビーフエキス、おろし生姜、おろしにんにく、チャツネ、酵母エキス、スパイス（クミン、コリアンダー、ターメリック、カルダモン、赤唐辛子）、（一部に小麦・牛肉・鶏肉・バナナ・りんごを含む）""",
            "nutrition_text":"""エネルギー218kcalたんぱく質8.4g脂質11.2g炭水化物20.8g糖質18.2g食物繊維2.6g食塩相当量2.1g""",
        },
        "国産野菜のこくうまシチュー":{
            "ingredients_text":"""野菜（じゃがいも（国産、遺伝子組換えでない）、にんじん、たまねぎ）、鶏肉（国産）、濃縮乳、生クリーム、小麦粉、食用油脂（牛脂）、砂糖、チキンエキス、食塩、バター、野菜エキス、おろしにんにく、酵母エキス、香辛料、（一部に乳成分・小麦・牛肉・鶏肉を含む）""",
            "nutrition_text":"""エネルギー185kcalたんぱく質7.6g脂質10.4g炭水化物15.2g糖質14.1g食物繊維1.1g食塩相当量1.6g""",
        },
        "無添加お豆グラタン":{
            "ingredients_text":"""豆乳（国内製造）、野菜（たまねぎ、ほうれん草）、ペンネ、豆類（ひよこ豆、赤いんげん豆、青えんどう豆）、豆乳クリーム、小麦粉、食用植物油脂、砂糖、食塩、酵母エキス、おろしにんにく、昆布だし、香辛料、（一部に小麦・大豆を含む）""",
            "nutrition_text":"""エネルギー245kcalたんぱく質9.2 g脂質12.5 g炭水化物26.4g糖質23.1g食物繊維3.3g食塩相当量1.4g""",
        },
        "美味しい肉まん":{
            "ingredients_text":"""皮（小麦粉（国内製造）、砂糖、ラード、イースト、食塩）、具（豚肉（国産）、たまねぎ（国産）、たけのこ水煮、豚脂、しょうゆ、砂糖、ごま油、オイスターソース、おろししょうが、ホタテエキス、食塩、香辛料）、（一部に小麦・豚肉・大豆・ごまを含む）""",
            "nutrition_text":"""エネルギー322kcalたんぱく質11.5g脂質12.8g炭水化物40.2g糖質38.6g食物繊維1.6g食塩相当量1.3g""",
        },
        "脂肪分ゼロ濃厚抹茶アイス":{
            "ingredients_text":"""無脂肪牛乳（国内製造）、砂糖、食物繊維、乳製品、抹茶（宇治抹茶100%）、寒天、こんにゃく粉／香料、安定剤（増粘多糖類）、甘味料（ステビア）、（一部に乳成分を含む）""",
            "nutrition_text":"""エネルギー78 kcalたんぱく質4.2g脂質0.0g炭水化物18.5g糖質15.2g食物繊維3.3 g食塩相当量0.1 g""",
        },
    }

    for product_name, data in products_data.items():
        product = db.query(Product).filter(
            Product.product_name == product_name
        ).first()

        if not product:
            print(f"❌ {product_name} が見つかりません")
            continue

        exists = db.query(ProductIngredient).filter(
            ProductIngredient.product_id == product.id
        ).first()

        if exists:
            print(f"⚠️ {product_name} の ingredients は既に存在するためスキップします")
            continue

        ingredient = ProductIngredient(
            product_id=product.id,
            ingredients_text=data["ingredients_text"].strip(),
            nutrition_text=data["nutrition_text"].strip()
        )

        db.add(ingredient)
        print(f"✅ {product_name} の原材料名、栄養成分をシードしました")
    
    db.commit()