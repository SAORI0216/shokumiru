from app.ai.nutrition_parser import parse_nutrition_text, nutrition_flags_from_values

def test_parse_nutrition_text_basic():
    text = """
    エネルギー 78 kcal
    たんぱく質 4.2 g
    脂質 0.0 g
    炭水化物 18.5 g
    糖質 15.2 g
    """
    values = parse_nutrition_text(text)

    assert values["calorie"] == 78
    assert values["protein"] == 4.2
    assert values["fat"] == 0.0
    assert values["sugar"] == 15.2


def test_nutrition_flags():
    values = {
        "calorie": 78,
        "protein": 12.0,
        "fat": 2.5,
        "sugar": 4.0,
    }
    flags = nutrition_flags_from_values(values)

    assert flags["nutrient_low_calorie"] is True
    assert flags["nutrient_high_protein"] is True
    assert flags["nutrient_low_fat"] is True
    assert flags["nutrient_low_carb"] is True

    # 異常系
    def test_parse_nutrition_text_missing_values():
    text = """
    エネルギー ---
    たんぱく質 不明
    """
    values = parse_nutrition_text(text)

    assert values["calorie"] is None
    assert values["protein"] is None
    
    # 表記揺れ
    def test_parse_nutrition_text_variation():
    text = """
    エネルギー：78kcal
    たんぱく質 4.2g
    脂質0g
    """
    values = parse_nutrition_text(text)

    assert values["calorie"] == 78
    assert values["protein"] == 4.2
    assert values["fat"] == 0.0
    
    # 境界値
    def test_low_calorie_boundary():
    values = {"calorie": 100}
    flags = nutrition_flags_from_values(values)

    assert flags["nutrient_low_calorie"] is True

    values = {"calorie": 101}
    flags = nutrition_flags_from_values(values)

    assert flags["nutrient_low_calorie"] is False



