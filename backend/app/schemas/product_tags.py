from pydantic import BaseModel

class ProductTagsResponse(BaseModel):
    product_id: int
    allergen_egg: bool
    allergen_milk: bool
    allergen_wheat: bool
    allergen_buckwheat: bool
    allergen_peanut: bool
    allergen_walnut: bool
    allergen_shrimp: bool
    allergen_crab: bool
    restriction_vegan: bool
    restriction_glutenfree: bool
    nutrient_low_carb: bool
    nutrient_low_fat: bool
    nutrient_high_protein: bool
    nutrient_low_calorie: bool
    avoidance_sodium_nitrite: bool
    avoidance_artificial_sweeteners: bool
    avoidance_synthetic_colorings: bool
    avoidance_preservatives: bool

    class Config:
        orm_mode = True