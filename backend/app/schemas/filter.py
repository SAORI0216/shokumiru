# app/schemas/filter.py
from pydantic import BaseModel

class FilterCreate(BaseModel):
    filter_name: str
    filters: dict[str, bool]
