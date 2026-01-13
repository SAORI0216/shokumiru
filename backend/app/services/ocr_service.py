import re
from openai import OpenAI
from app.schemas.ingredient_analysis import (
    ProductNameOCRResponse,
    IngredientOCRResponse,
)

client = OpenAI()

async def ocr_product_name(image_url: str) -> ProductNameOCRResponse:
    response = client.responses.create(
        model="gpt-4o-mini",
        input=[{
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": (
                        "この食品パッケージ画像から、"
                        "商品名として最も適切な文字列を1つだけ抽出してください。\n\n"
                        "【ルール】\n"
                        "- キャッチコピー、説明文、容量、価格、メーカー名は含めない\n"
                        "- パッケージ正面で最も大きく表示されている名称を優先する\n"
                        "- 改行や補足説明は入れず、商品名のみを返す\n"
                        "- 不明な場合は、最も商品名に近い文字列を返す"
                    )
                },
                {
                    "type": "input_image",
                    "image_url": image_url
                }
            ]
        }]
    )

    return ProductNameOCRResponse(
        product_name=response.output_text.strip()
    )

def extract_product_type(text: str) -> str | None:
    """
    原材料表示テキストから「名称」を抽出する
    例: 名称：菓子
    """
    match = re.search(r"名称[:：]\s*([^\n]+)", text)
    return match.group(1).strip() if match else None


async def ocr_ingredients(image_url: str) -> IngredientOCRResponse:
    response = client.responses.create(
        model="gpt-4o-mini",
        input=[{
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": (
                        "この画像から原材料表示のみを、"
                        "原文どおりに文字起こししてください。"
                        "注意書き（「一部に◯◯を含む」など）も含めてください。"
                        "「原材料名：」から書き出さず、"
                        "原材料表示のみにしてください。"
                    )
                },
                {
                    "type": "input_image",
                    "image_url": image_url
                }
            ]
        }]
    )

    ingredients_text = response.output_text.strip()
    product_type = extract_product_type(ingredients_text)

    return IngredientOCRResponse(
        ingredients_text=ingredients_text,
        product_type=product_type,
    )


async def ocr_nutrition(image_url: str) -> dict:
    response = client.responses.create(
        model="gpt-4o-mini",
        input=[{
            "role": "user",
            "content": [
                {
                    "type": "input_text",
                    "text": "この画像から「栄養成分表示」のみを、原文どおりに文字起こししてください。数値・単位・改行を含めてそのまま出力してください。"
                },
                {
                    "type": "input_image",
                    "image_url": image_url
                }
            ]
        }]
    )

    return {
        "nutrition_text": response.output_text
    }