import re

def extract_value(text: str, keyword: str) -> float | None:
    pattern = rf"{keyword}.*?([\d.]+)\s*(kcal|g)"
    match = re.search(pattern, text)
    if not match:
        return None
    return float(match.group(1))


def parse_nutrition_text(text: str) -> dict:
    return {
        "calorie": extract_value(text, "エネルギー"),
        "protein": extract_value(text, "たんぱく質"),
        "fat": extract_value(text, "脂質"),
        "carbs": extract_value(text, "炭水化物"),
        "sugar": extract_value(text, "糖質"),
    }

def nutrition_flags_from_values(values: dict) -> dict[str, bool]:
    fat = values.get("fat")
    protein = values.get("protein")
    sugar = values.get("sugar") or values.get("carbs")
    calorie = values.get("calorie")

    return {
        "nutrient_low_fat": fat is not None and fat <= 3.0,
        "nutrient_high_protein": protein is not None and protein >= 10.0,
        "nutrient_low_carb": sugar is not None and sugar <= 5.0,
        "nutrient_low_calorie": calorie is not None and calorie <= 100,
    }
