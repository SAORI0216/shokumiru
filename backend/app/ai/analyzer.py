from app.ai.normalize import normalize_ingredients
from app.ai.classify import classify_ingredients

def analyze_ingredients(raw_text: str, claims_text: str = "") -> dict:
    """
    原材料表示とパッケージ文言を解析し、
    DBに保存できる形式の dict を返す
    """

    normalized = normalize_ingredients(raw_text)

    # claims_text を classify に渡す
    normalized["claims_text"] = claims_text

    classified = classify_ingredients(normalized)
    print("=== CLASSIFY RESULT ===")
    print(classified)

    return {
        "raw_text": raw_text,
        "claims_text": claims_text,
        **classified
    }
