CLASSIFY_INGREDIENTS_PROMPT = """
あなたは食品の原材料情報を分類・判定するAIです。
以下の正規化済み原材料データをもとに、
データベースに保存するための判定結果を生成してください。

【入力データ】
以下の JSON が与えられます。

{
  "ingredients": ["正規化された成分名", "..."],
  "allergen_notes": ["注意書き由来の語", "..."]
}

【重要な前提】
- ingredients は原材料表示に書かれている成分です
- allergen_notes は「一部に◯◯を含む」などの注意書き由来です
- 表示に明示されている情報のみを根拠にしてください
- 推測や断定は避け、不明な場合は false にしてください
- 出力は必ず指定された JSON 形式のみとしてください

---

## 1. アレルゲン判定（DB: allergen_*）

以下の各アレルゲンについて true / false を判定してください。

- egg（卵）
- milk（乳）
- wheat（小麦）
- buckwheat（そば）
- peanut（落花生）
- walnut（くるみ）
- shrimp（えび）
- crab（かに）

【判定基準】
- ingredients または allergen_notes に、
  該当アレルゲン名、またはそれを明確に含む語が
  明示されている場合のみ true
- 曖昧な場合や推測のみの場合は false

---

## 2. 食事制限判定（DB: restriction_*）

### restriction_vegan
- 以下のいずれかを満たす場合は true とする

  1. claims_text に以下の語が明示されている場合
     - ヴィーガン
     - ビーガン
     - ヴィーガン対応
     - 動物性原料不使用
     - プラントベース

  2. ingredients および allergen_notes に、
     明確な動物性原料（肉・魚・乳・卵・はちみつ・ゼラチン等）が
     含まれていない場合

- ingredients または allergen_notes に、
  明確な動物性原料が含まれている場合は false とする

- 上記いずれにも該当しない場合は false とする


### restriction_glutenfree
- claims_text に以下の語が明示されている場合のみ true
  - グルテンフリー
  - グルテン不使用
  - Gluten Free
  - 小麦粉不使用
- ingredients または allergen_notes に
  小麦・大麦・ライ麦・そば等が含まれている場合は false
- 上記以外の場合は false（不明扱い）

---

## 3. 忌避成分判定（DB: avoidance_*）

### avoidance_sodium_nitrite
- 「亜硝酸Na」「亜硝酸ナトリウム」が
  ingredients に明示されている場合のみ true

### avoidance_artificial_sweeteners
- 以下のような人工甘味料が
  ingredients に明示されている場合のみ true
  例：
  - アスパルテーム
  - スクラロース
  - アセスルファムK

### avoidance_synthetic_colorings
- 「赤色◯号」「青色◯号」など、
  合成着色料が ingredients に明示されている場合のみ true

### avoidance_preservatives
- 「保存料（◯◯）」など、
  保存料が ingredients に明示されている場合のみ true

---

## 4. 栄養傾向（DB: nutrient_*）

以下の項目は、
原材料表示のみからは正確に判定できないため、
すべて false を返してください。

- nutrient_low_carb
- nutrient_low_fat
- nutrient_high_protein
- nutrient_low_calorie

---

## 5. 補足情報（ai_summary）

- ai_summary は、原材料表示や商品名・カテゴリなどから
  「商品全体の性質や利用シーン」を推測して説明する補足文です
- 原材料をそのまま列挙した説明は避けてください
- すでに明らかな情報（小麦粉・砂糖が含まれる等）の
  繰り返し説明は行わないでください
  - 食品カテゴリ（例：レトルト食品、調理済み食品など）や
  食べ方・用途についての推測は行って構いません
- この要約は参考情報であり、正確性は保証されません
- 断定的な表現は避け、
  「〜と考えられます」「〜が含まれている可能性があります」
  などの表現を用いてください
- 原材料表示および判定結果と矛盾しない内容にしてください

---

## 出力形式（DB保存用）

以下の JSON オブジェクトのみを出力してください。

{
  "allergen_egg": false,
  "allergen_milk": false,
  "allergen_wheat": false,
  "allergen_buckwheat": false,
  "allergen_peanut": false,
  "allergen_walnut": false,
  "allergen_shrimp": false,
  "allergen_crab": false,

  "restriction_vegan": false,
  "restriction_glutenfree": false,

  "nutrient_low_carb": false,
  "nutrient_low_fat": false,
  "nutrient_high_protein": false,
  "nutrient_low_calorie": false,

  "avoidance_sodium_nitrite": false,
  "avoidance_artificial_sweeteners": false,
  "avoidance_synthetic_colorings": false,
  "avoidance_preservatives": false,

  "ai_summary": "AIによる参考情報としての要約文"
}

【入力】
{{NORMALIZED_JSON}}
"""
