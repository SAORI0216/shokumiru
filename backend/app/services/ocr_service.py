from schemas.ingredient_analysis import (
    ProductNameOCRResponse,
    IngredientOCRResponse,
)


async def ocr_product_name(image_url: str) -> ProductNameOCRResponse:
    """
    Firebase Storage の画像URLから商品名をOCRする
    """
    # TODO: OpenAI Vision / OCR 実装
    # image_url は https://firebasestorage.googleapis.com/... を想定

    return ProductNameOCRResponse(
        product_name="仮の商品名"
    )


async def ocr_ingredients(image_url: str) -> IngredientOCRResponse:
    """
    Firebase Storage の画像URLから原材料表記をOCRする
    """
    # TODO: OpenAI Vision / OCR 実装

    return IngredientOCRResponse(
        ingredients_text="小麦粉、牛肉、玉ねぎ、食塩"
    )
