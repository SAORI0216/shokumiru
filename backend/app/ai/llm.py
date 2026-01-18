import os
import re
from openai import OpenAI

client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))

def extract_json(text: str) -> str:
    """
    LLMの返却から JSON オブジェクトだけを抜き出す
    ```json ... ``` が付いていても対応する
    """
    # ```json や ``` を除去
    cleaned = re.sub(r"```(?:json)?", "", text).strip()

    # 最初の { ... } を取得
    match = re.search(r"\{.*\}", cleaned, re.DOTALL)
    if not match:
        raise ValueError("No JSON object found in LLM response")

    return match.group(0)

def call_llm(prompt: str) -> str:
    response = client.responses.create(
        model="gpt-4o-mini",
        input=prompt,
        max_output_tokens=1000,
    )

    raw_text = response.output_text
    return extract_json(raw_text)