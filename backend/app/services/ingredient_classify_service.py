from app.schemas.ingredient_analysis import IngredientClassifyResponse


async def classify_ingredients(
    ingredients_text: str,
) -> IngredientClassifyResponse:
    """
    OpenAIで原材料を解析し、タグを返す
    """

    # TODO: OpenAI 呼び出しは後で入れる
    # 今は最低限の動作確認用

    return IngredientClassifyResponse(
        ingredients=[],
        tags={},
        summary=None,
    )