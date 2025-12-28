from app.ai.analyzer import analyze_ingredients
from app.ai.normalize import normalize_ingredients

RAW_TEXT = "野菜（玉ねぎ（国産）、じゃがいも、にんじん）、鶏肉、カレールウ（小麦粉、食用油脂（牛脂）、カレー粉、砂糖、食塩、バナナパウダー、りんごピューレ）、炒め玉ねぎ、トマトペースト、ビーフエキス、おろし生姜、おろしにんにく、チャツネ、酵母エキス、スパイス（クミン、コリアンダー、ターメリック、カルダモン、赤唐辛子）、（一部に小麦・牛肉・鶏肉・バナナ・りんごを含む）"

print("=== RAW_TEXT ===")
print(RAW_TEXT)

print("\n=== NORMALIZED (normalize_ingredients) ===")
normalized = normalize_ingredients(RAW_TEXT)
print(normalized)

print("\n=== ANALYZED RESULT ===")
result = analyze_ingredients(RAW_TEXT)
for k, v in result.items():
    print(k, ":", v)
