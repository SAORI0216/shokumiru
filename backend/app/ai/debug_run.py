from app.ai.analyzer import analyze_ingredients
from app.ai.normalize import normalize_ingredients

RAW_TEXT = "めん（小麦粉（国内製造）、小麦たん白、食塩）、スープ（醤油、砂糖、豆乳、食塩、酵母エキス、ソテードオニオン、トマトピューレー、植物油脂、じゃがいもペースト、昆布エキス、カレー粉、ターメリック）／加工でん粉、かんすい、（一部に小麦・大豆を含む）"

print("=== RAW_TEXT ===")
print(RAW_TEXT)

print("\n=== NORMALIZED (normalize_ingredients) ===")
normalized = normalize_ingredients(RAW_TEXT)
print(normalized)

print("\n=== ANALYZED RESULT ===")
result = analyze_ingredients(RAW_TEXT)
for k, v in result.items():
    print(k, ":", v)
