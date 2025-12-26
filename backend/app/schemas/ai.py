from pydantic import BaseModel

class AnalyzeRequest(BaseModel):
    ingredients_text: str
    claims_text: str | None = None
