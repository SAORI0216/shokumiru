"use client";

import { useState } from "react";
import Image from "next/image";

type FilterPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function FilterPopup({ isOpen, onClose }: FilterPopupProps) {
  if (!isOpen) return null;

  /* ======================
     アレルギー
  ====================== */
  const allergies = [
    { label: "たまご", src: "/allergy/egg.png" },
    { label: "乳", src: "/allergy/milk.png" },
    { label: "小麦", src: "/allergy/wheat.png" },
    { label: "そば", src: "/allergy/buckwheat.png" },
    { label: "落花生", src: "/allergy/peanut.png" },
    { label: "えび", src: "/allergy/shrimp.png" },
    { label: "かに", src: "/allergy/crab.png" },
    { label: "くるみ", src: "/allergy/walnut.png" },
  ];
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);

  /* ======================
     制限メニュー・栄養指標
  ====================== */
  const restrictionOptions = ["グルテンフリー", "ヴィーガン\n（動物性不使用）"];
  const nutritionOptions = ["低糖質", "低脂質", "高タンパク", "低カロリー"];

  const [restrictionSelected, setRestrictionSelected] = useState<string[]>([]);
  const [nutritionSelected, setNutritionSelected] = useState<string[]>([]);

  /* ======================
     添加物
  ====================== */
  const additives = [
    "亜硝酸ナトリウム (発色剤)",
    "人工甘味料 (アスパルテーム、アセスルファムK、スクラロースなど)",
    "合成着色料 (赤色〇号、黄色〇号など)",
    "合成保存料 (ソルビン酸K、安息香酸ナトリウム)",
  ];
  const [uncheckedAdditives, setUncheckedAdditives] = useState<string[]>([]);

  /* ======================
     共通トグル
  ====================== */
  const toggle = (
    value: string,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setList((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  return (
    <>
      {/* 背景 */}
      <div className="fixed inset-0 z-40 bg-black/10" onClick={onClose} />

      {/* 本体 */}
      <div className="fixed bottom-0 left-1/2 z-50 mb-4 w-[341px] -translate-x-1/2 rounded-lg bg-white/80 p-4 backdrop-blur-md shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* タイトル */}
        <div className="relative mb-2">
          <h2 className="text-center text-lg font-bold text-text-base">マイフィルタ</h2>
          <button
            onClick={onClose}
            className="absolute right-0 top-0 text-3xl font-extrabold text-primary"
          >
            ×
          </button>
        </div>

        {/* ===== アレルギー ===== */}
        <div className="border-t border-dashed border-text-base my-2" />
        <p className="text-sm font-bold text-text-base">アレルギー</p>
        <p className="text-xs text-text-base mb-2">選択したアレルゲンを含まない商品を探す</p>

        <div className="grid grid-cols-4 gap-3 mb-4">
          {allergies.map((item) => {
            const active = selectedAllergies.includes(item.label);
            return (
              <button
                key={item.label}
                onClick={() => toggle(item.label, selectedAllergies, setSelectedAllergies)}
                className="flex flex-col items-center gap-1"
              >
                {/* 画像だけを囲む外枠 */}
                <div
                  className={`relative flex items-center justify-center w-[60px] h-[60px] rounded-xl border-3
                    ${active ? "border-primary" : "border-placeholder"}`}
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={60}
                    height={60}
                    className="rounded-xl"
                  />
                  {active && <span className="absolute text-xl font-bold text-primary">✓</span>}
                </div>

                {/* テキストは外枠の外 */}
                <span className="text-xs text-text-base">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* ===== 制限メニュー ===== */}
        <div className="border-t border-dashed border-text-base my-2" />
        <p className="text-sm font-bold text-text-base mb-2">制限メニュー</p>

        <div className="flex justify-center gap-3 mb-4">
          {restrictionOptions.map((opt) => {
            const active = restrictionSelected.includes(opt);
            return (
              <button
                key={opt}
                onClick={() => toggle(opt, restrictionSelected, setRestrictionSelected)}
                className={`w-[136px] h-[54px] rounded-xl border-3 text-xs font-bold text-center whitespace-pre-line
                  ${active ? "border-primary text-primary" : "border-placeholder text-gray-400"}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* ===== 栄養指標 ===== */}
        <div className="border-t border-dashed border-text-base my-2" />
        <p className="text-sm font-bold text-text-base">栄養指標</p>
        <p className="text-xs text-text-base mb-2">〇〇〇〇の基準に基づいています。</p>

        <div className="grid grid-cols-2 justify-items-center gap-3 mb-4">
          {nutritionOptions.map((opt) => {
            const active = nutritionSelected.includes(opt);
            return (
              <button
                key={opt}
                onClick={() => toggle(opt, nutritionSelected, setNutritionSelected)}
                className={`w-[136px] h-[54px] rounded-xl border-3 text-xs font-bold
                  ${active ? "border-primary text-primary" : "border-placeholder text-gray-400"}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* ===== 添加物 ===== */}
        <div className="border-t border-dashed border-text-base my-2" />
        <p className="text-sm font-bold text-text-base">添加物</p>
        <p className="text-xs text-text-base mb-2">選択された添加物を含まない商品を探す</p>

        <div className="space-y-1 mb-4">
          {additives.map((item) => {
            const unchecked = uncheckedAdditives.includes(item);
            return (
              <button
                key={item}
                onClick={() => toggle(item, uncheckedAdditives, setUncheckedAdditives)}
                className="block text-left text-xs text-text-base"
              >
                {unchecked ? "▢" : "✅"} {item}
              </button>
            );
          })}
        </div>

        {/* 更新 */}
        <div className="flex justify-center">
          <button className="rounded-lg bg-primary px-8 py-3 text-sm font-bold text-white">
            更新する
          </button>
        </div>
      </div>
    </>
  );
}
