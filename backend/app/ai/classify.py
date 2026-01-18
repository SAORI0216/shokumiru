import json
from app.ai.prompts.classify_prompt import CLASSIFY_INGREDIENTS_PROMPT
from app.ai.llm import call_llm

def classify_ingredients(normalized_json: dict) -> dict:
    prompt = CLASSIFY_INGREDIENTS_PROMPT.replace(
        "{{NORMALIZED_JSON}}",
        json.dumps(normalized_json, ensure_ascii=False)
    )
    response = call_llm(prompt)
    print("=== RAW LLM RESPONSE (classify) ===")
    print(response)
    return json.loads(response)
