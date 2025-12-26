# 検証用のスクリプト(手動で動かす)

from app.core.database import SessionLocal
from app.ai.service import analyze_and_save_product_tags

RAW_TEXT = "野菜（玉ねぎ（国産）、じゃがいも、にんじん）、鶏肉、カレールウ（小麦粉、食用油脂（牛脂）、カレー粉、砂糖、食塩、バナナパウダー、りんごピューレ）、炒め玉ねぎ、トマトペースト、ビーフエキス、おろし生姜、おろしにんにく、チャツネ、酵母エキス、スパイス（クミン、コリアンダー、ターメリック、カルダモン、赤唐辛子）、（一部に小麦・牛肉・鶏肉・バナナ・りんごを含む）"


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
