# app/services/category_classify_service.py

from openai import OpenAI
from app.schemas.category_analysis import CategoryClassifyResponse
import json
import re

client = OpenAI()

async def classify_category(product_name: str) -> CategoryClassifyResponse:
    prompt = f"""
あなたは食品カテゴリ分類AIです。

【カテゴリ一覧】
1: お惣菜（カレー、シチュー、グラタン、肉まん、缶詰 等）
3: スイーツ・お菓子（プリン、アイス、シュークリーム、クッキー 等）

【定義】
- スイーツ・お菓子とは、
  一般に「間食・甘味として認識される食品」を指す。
  （例：クッキー、ビスケット、サブレ、ケーキ、プリン、ゼリー、アイス 等）

【最優先ルール】
- 商品名に上記定義に該当する語が1つでも含まれている場合は、
  他の条件をすべて無視して必ず 3 を返す。

【補足ルール】
- 「低糖質」「ロカボ」「高たんぱく」「ヘルシー」などの
  栄養・健康を表す語はカテゴリ判断には使わず、
  商品の主となる食品名のみで判断する。

【ルール】
- 上記以外は存在しない。
- 必ず 1 または 3 を返す。

【出力形式（JSONのみ）】
{{"category_id": 1 または 3}}

商品名: {product_name}
"""

    response = client.responses.create(
        model="gpt-4o-mini",
        input=prompt,
    )

    text = response.output_text
    match = re.search(r"\{.*\}", text, re.S)

    if not match:
        return CategoryClassifyResponse()

    try:
        data = json.loads(match.group())

        if data.get("category_id") not in (1, 3):
            return CategoryClassifyResponse()

        return CategoryClassifyResponse(
            category_id=data["category_id"],
            confidence=data.get("confidence"),
        )
    except Exception:
        return CategoryClassifyResponse()
