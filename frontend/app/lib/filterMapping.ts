export const FILTER_MAPPING = {
  allergies: {
    たまご: "egg",
    乳: "milk",
    小麦: "wheat",
    そば: "buckwheat",
    落花生: "peanut",
    くるみ: "walnut",
    えび: "shrimp",
    かに: "crab",
  },
  restrictionSelected: {
    "ヴィーガン\n（動物性不使用）": "vegan",
    グルテンフリー: "glutenfree",
  },
  nutritionSelected: {
    低糖質: "low_carb",
    低脂質: "low_fat",
    高タンパク: "high_protein",
    低カロリー: "low_calorie",
  },
  uncheckedAdditives: {
    "亜硝酸ナトリウム (発色剤)": "sodium_nitrite",
    "人工甘味料 (アスパルテーム、アセスルファムK、スクラロースなど)": "artificial_sweeteners",
    "合成着色料 (赤色〇号、黄色〇号など)": "synthetic_colorings",
    "合成保存料 (ソルビン酸K、安息香酸ナトリウム)": "preservatives",
  },
} as const;
