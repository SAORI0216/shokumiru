from pydantic import BaseModel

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
    filter_name: str
    filters: FilterFlags
