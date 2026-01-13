CLASSIFY_INGREDIENTS_PROMPT = """
あなたは食品の原材料情報を分類・判定するAIです。
以下の正規化済み原材料データをもとに、
データベースに保存するための判定結果を生成してください。

【入力データ】
以下の JSON が与えられます。

{
  "ingredients": ["正規化された成分名", "..."],
  "allergen_notes": ["注意書き由来の語", "..."],
  "claims_text": "パッケージ説明・特徴文（存在しない場合は空文字）"
}

【重要な前提】
- ingredients は原材料表示に書かれている成分です
- allergen_notes は「一部に◯◯を含む」などの注意書き由来です
- 表示に明示されている情報のみを根拠にしてください
- 出力は必ず指定された JSON 形式のみとしてください
- ai_summary は必ず1文で、「主原料」「食品カテゴリ」「特徴」を含めてください。
- restriction_vegan_confidence は"high" / "medium" / "unknown" のいずれかのみを返してください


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
  明示されている場合は true
- 曖昧な場合や推測のみの場合は false

---

## 2. 食事制限判定（DB: restriction_*）

### restriction_vegan_confidence

以下の条件で判定してください。

【基本方針】
- 明示されている原材料情報のみを根拠に、
- ヴィーガンである「確信度」を以下の3段階で判定してください。

- high
- medium
- unknown

【判定基準】

- high：
  動物性原料が明示されておらず、
  ヴィーガンの可能性が高い場合

- medium：
  動物性原料は明示されていないが、
  表示情報が限定的でヴィーガンと断定できない場合

- unknown：
  判断に必要な情報が不足している場合

【unknown にしてよい条件】
- 推測が必要な場合
- 表示情報が曖昧な場合

【絶対ルール】
- 推測のみを理由に low / false 相当の判断をしてはいけません
- 「乳化剤」「香料」「酵母エキス」「香辛料」などは
  動物由来と明示されていない限り
  confidence を下げる理由にはなりません


### restriction_glutenfree

【判定ルール】
- allergen_wheat が true の場合のみ false
- allergen_wheat が false の場合は true

【重要】
- ingredients / allergen_notes を直接見て再判定してはいけません
- 必ず「allergen_wheat の結果」のみを根拠にしてください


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

あなたは「商品紹介文を1文で要約する担当」です。
以下の情報を必ず総合的に使ってください。

- ingredients（主原料・特徴的な原料）
- claims_text（パッケージに書かれている特徴文）
- 原材料の構成から推測できる食品カテゴリや食感・味の傾向

【出力例】
- 「豆乳を主原料としたスイーツで、やさしい甘さと口当たりが特徴の商品と考えられます。」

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

  "restriction_vegan_confidence": "unknown",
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
