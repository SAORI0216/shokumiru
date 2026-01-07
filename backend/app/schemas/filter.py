from pydantic import BaseModel
from typing import Dict, List, Optional

class FilterFlags(BaseModel):
    egg: bool
    milk: bool
    wheat: bool
    buckwheat: bool
    peanut: bool
    walnut: bool
    shrimp: bool
    crab: bool

    vegan: bool
    glutenfree: bool

    low_carb: bool
    low_fat: bool
    high_protein: bool
    low_calorie: bool

    sodium_nitrite: bool
    artificial_sweeteners: bool
    synthetic_colorings: bool
    preservatives: bool


class FilterCreate(BaseModel):
    id: Optional[int] = None   # ← ★追加
    filter_name: str
    filters: FilterFlags


class UserFilterResponse(BaseModel):
    id: int
    filter_name: str
    filters: Dict[str, bool]

    class Config:
        orm_mode = True


class UserFilterListResponse(BaseModel):
    filters: List[UserFilterResponse]
