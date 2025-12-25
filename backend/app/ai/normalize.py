import json
from app.ai.prompts.normalize_prompt import NORMALIZE_INGREDIENTS_PROMPT
from app.ai.llm import call_llm

def normalize_ingredients(raw_text: str) -> dict:
    prompt = NORMALIZE_INGREDIENTS_PROMPT.replace("{{RAW_TEXT}}", raw_text)
    response = call_llm(prompt)

    print("=== RAW LLM RESPONSE (normalize) ===")
    print(response)
    print("===================================")

    return json.loads(response)
