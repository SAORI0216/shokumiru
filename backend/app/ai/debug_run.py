# 検証用のスクリプト(手動で動かす)

from app.core.database import SessionLocal
from app.ai.service import analyze_and_save_product_tags

RAW_TEXT = "小麦粉〔小麦（国産）〕、豆腐〔大豆（国産）、植物油、その他〕、砂糖、植物油、鶏卵、イソマルトオリゴ糖シラップ／膨張剤、香料、植物レシチン"


def main():
    db = SessionLocal()
    try:
        tag = analyze_and_save_product_tags(
            db=db,
            product_id=3,
            ingredients_text=RAW_TEXT,
        )
        print("product_tags saved:", tag.id)
    finally:
        db.close()


if __name__ == "__main__":
    main()
