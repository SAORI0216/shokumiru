# 検証用のスクリプト(手動で動かす)

from app.core.database import SessionLocal
from app.ai.service import analyze_and_save_product_tags

RAW_TEXT = "めん（小麦粉（国内製造）、小麦たん白、食塩）、スープ（醤油、砂糖、豆乳、食塩、酵母エキス、ソテードオニオン、トマトピューレー、植物油脂、じゃがいもペースト、昆布エキス、カレー粉、ターメリック）／加工でん粉、かんすい、（一部に小麦・大豆を含む）"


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
