from sqlalchemy.orm import Session
from app.models.category import Category

def seed_categories(db: Session) -> None:
    #categories テーブルに初期データを投入する。すでにデータが存在する場合は何もしない。
    exists = db.query(Category).first()
    if exists:
        print("⚠️ categories はすでに存在しているのでスキップします。")
        return
    
    categories = [
        "加工食品（レトルト・缶詰など）",
        "調味料・オイル",
        "スイーツ・お菓子",
        "飲料",
        "パン・シリアル・穀物",
        "冷凍食品",
        "その他",
    ]

    objects = [Category(category_name=name) for name in categories]

    db.add_all(objects)
    db.commit()


    print(f"✅ categories を {len(objects)} 件シードしました")