// "use client";

// import { useState } from "react";
// import Image from "next/image";

// type FilterPopupProps = {
//   isOpen: boolean;
//   onClose: () => void;
// };

// export default function FilterPopup({ isOpen, onClose }: FilterPopupProps) {
//   if (!isOpen) return null;

//   /* ======================
//      アレルギー
//   ====================== */
//   const allergies = [
//     { label: "たまご", src: "/allergy/egg.png" },
//     { label: "乳", src: "/allergy/milk.png" },
//     { label: "小麦", src: "/allergy/wheat.png" },
//     { label: "そば", src: "/allergy/buckwheat.png" },
//     { label: "落花生", src: "/allergy/peanut.png" },
//     { label: "えび", src: "/allergy/shrimp.png" },
//     { label: "かに", src: "/allergy/crab.png" },
//     { label: "くるみ", src: "/allergy/walnut.png" },
//   ];
//   const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);

//   /* ======================
//      制限メニュー・栄養指標
//   ====================== */
//   const restrictionOptions = ["グルテンフリー", "ヴィーガン\n（動物性不使用）"];
//   const nutritionOptions = ["低糖質", "低脂質", "高タンパク", "低カロリー"];

//   const [restrictionSelected, setRestrictionSelected] = useState<string[]>([]);
//   const [nutritionSelected, setNutritionSelected] = useState<string[]>([]);

//   /* ======================
//      添加物
//   ====================== */
//   const additives = [
//     "亜硝酸ナトリウム (発色剤)",
//     "人工甘味料 (アスパルテーム、アセスルファムK、スクラロースなど)",
//     "合成着色料 (赤色〇号、黄色〇号など)",
//     "合成保存料 (ソルビン酸K、安息香酸ナトリウム)",
//   ];
//   const [uncheckedAdditives, setUncheckedAdditives] = useState<string[]>([]);

//   /* ======================
//      共通トグル
//   ====================== */
//   const toggle = (
//     value: string,
//     list: string[],
//     setList: React.Dispatch<React.SetStateAction<string[]>>
//   ) => {
//     setList((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
//   };

//   return (
//     <>
//       {/* 背景 */}
//       <div className="fixed inset-0 z-40 bg-black/10" onClick={onClose} />

//       {/* 本体 */}
//       <div className="fixed bottom-0 left-1/2 z-50 mb-4 w-[341px] -translate-x-1/2 rounded-lg bg-white/80 p-4 backdrop-blur-md shadow-2xl max-h-[90vh] overflow-y-auto">
//         {/* タイトル */}
//         <div className="relative mb-2">
//           <h2 className="text-center text-lg font-bold text-text-base">マイフィルタ</h2>
//           <button
//             onClick={onClose}
//             className="absolute right-0 top-0 text-3xl font-extrabold text-primary"
//           >
//             ×
//           </button>
//         </div>

//         {/* ===== アレルギー ===== */}
//         <div className="border-t border-dashed border-text-base my-2" />
//         <p className="text-sm font-bold text-text-base">アレルギー</p>
//         <p className="text-xs text-text-base mb-2">選択したアレルゲンを含まない商品を探す</p>

//         <div className="grid grid-cols-4 gap-3 mb-4">
//           {allergies.map((item) => {
//             const active = selectedAllergies.includes(item.label);
//             return (
//               <button
//                 key={item.label}
//                 onClick={() => toggle(item.label, selectedAllergies, setSelectedAllergies)}
//                 className="flex flex-col items-center gap-1"
//               >
//                 {/* 画像だけを囲む外枠 */}
//                 <div
//                   className={`relative flex items-center justify-center w-[60px] h-[60px] rounded-xl border-3
//                     ${active ? "border-primary" : "border-placeholder"}`}
//                 >
//                   <Image
//                     src={item.src}
//                     alt={item.label}
//                     width={60}
//                     height={60}
//                     className="rounded-xl"
//                   />
//                   {active && <span className="absolute text-xl font-bold text-primary">✓</span>}
//                 </div>

//                 {/* テキストは外枠の外 */}
//                 <span className="text-xs text-text-base">{item.label}</span>
//               </button>
//             );
//           })}
//         </div>

//         {/* ===== 制限メニュー ===== */}
//         <div className="border-t border-dashed border-text-base my-2" />
//         <p className="text-sm font-bold text-text-base mb-2">制限メニュー</p>

//         <div className="flex justify-center gap-3 mb-4">
//           {restrictionOptions.map((opt) => {
//             const active = restrictionSelected.includes(opt);
//             return (
//               <button
//                 key={opt}
//                 onClick={() => toggle(opt, restrictionSelected, setRestrictionSelected)}
//                 className={`w-[136px] h-[54px] rounded-xl border-3 text-xs font-bold text-center whitespace-pre-line
//                   ${active ? "border-primary text-primary" : "border-placeholder text-gray-400"}`}
//               >
//                 {opt}
//               </button>
//             );
//           })}
//         </div>

//         {/* ===== 栄養指標 ===== */}
//         <div className="border-t border-dashed border-text-base my-2" />
//         <p className="text-sm font-bold text-text-base">栄養指標</p>
//         <p className="text-xs text-text-base mb-2">〇〇〇〇の基準に基づいています。</p>

//         <div className="grid grid-cols-2 justify-items-center gap-3 mb-4">
//           {nutritionOptions.map((opt) => {
//             const active = nutritionSelected.includes(opt);
//             return (
//               <button
//                 key={opt}
//                 onClick={() => toggle(opt, nutritionSelected, setNutritionSelected)}
//                 className={`w-[136px] h-[54px] rounded-xl border-3 text-xs font-bold
//                   ${active ? "border-primary text-primary" : "border-placeholder text-gray-400"}`}
//               >
//                 {opt}
//               </button>
//             );
//           })}
//         </div>

//         {/* ===== 添加物 ===== */}
//         <div className="border-t border-dashed border-text-base my-2" />
//         <p className="text-sm font-bold text-text-base">添加物</p>
//         <p className="text-xs text-text-base mb-2">選択された添加物を含まない商品を探す</p>

//         <div className="space-y-1 mb-4">
//           {additives.map((item) => {
//             const unchecked = uncheckedAdditives.includes(item);
//             return (
//               <button
//                 key={item}
//                 onClick={() => toggle(item, uncheckedAdditives, setUncheckedAdditives)}
//                 className="block text-left text-xs text-text-base"
//               >
//                 {unchecked ? "▢" : "✅"} {item}
//               </button>
//             );
//           })}
//         </div>

//         {/* 更新 */}
//         <div className="flex justify-center">
//           <button className="rounded-lg bg-primary px-8 py-3 text-sm font-bold text-white">
//             更新する
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

"use client";

import Image from "next/image";
import React, { useState } from "react";
import Button from "@/app/components/Button";
import Toast from "./Toast";
import { useToast } from "../hooks/useToast";
import { FiltersState } from "@/app/lib/types/filter";
import { convertFilterToBackend } from "@/app/features/filter/useFilter";

type FilterPopupProps = {
  isOpen: boolean;
  onClose: () => void;

  activeTarget: "self" | "family";
  setActiveTarget: (v: "self" | "family") => void;

  filters: FiltersState;
  setFilters: React.Dispatch<React.SetStateAction<FiltersState>>;

  onSave: () => void;
};

export default function FilterPopup({
  isOpen,
  onClose,
  activeTarget,
  setActiveTarget,
  filters,
  setFilters,
  onSave,
}: FilterPopupProps) {
  const { visible, message, showToast } = useToast();
  const [isEditingName, setIsEditingName] = useState(false);

  const current = filters[activeTarget];
  const { allergies, restrictionSelected, nutritionSelected, uncheckedAdditives } = current.filter;

  const toggle = (key: keyof typeof current.filter, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [activeTarget]: {
        ...prev[activeTarget],
        filter: {
          ...prev[activeTarget].filter,
          [key]: prev[activeTarget].filter[key].includes(value)
            ? prev[activeTarget].filter[key].filter((v) => v !== value)
            : [...prev[activeTarget].filter[key], value],
        },
      },
    }));
  };

  const handleUpdate = async () => {
    try {
      const payload = convertFilterToBackend(current.filter);

      await fetch("/api/user-filters", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filter_name: current.name,
          filters: payload,
        }),
      });

      showToast("更新しました！");
    } catch (error) {
      console.error(error);
      showToast("更新に失敗しました");
    }
  };

  // ===== 選択肢 =====
  const allergyOptions = [
    { label: "たまご", src: "/allergy/egg.png" },
    { label: "乳", src: "/allergy/milk.png" },
    { label: "小麦", src: "/allergy/wheat.png" },
    { label: "そば", src: "/allergy/buckwheat.png" },
    { label: "落花生", src: "/allergy/peanut.png" },
    { label: "えび", src: "/allergy/shrimp.png" },
    { label: "かに", src: "/allergy/crab.png" },
    { label: "くるみ", src: "/allergy/walnut.png" },
  ];

  const restrictionOptions = ["グルテンフリー", "ヴィーガン\n（動物性不使用）"];
  const nutritionOptions = ["低糖質", "低脂質", "高タンパク", "低カロリー"];
  const additivesOptions = [
    "亜硝酸ナトリウム (発色剤)",
    "人工甘味料 (アスパルテーム、アセスルファムK、スクラロースなど)",
    "合成着色料 (赤色〇号、黄色〇号など)",
    "合成保存料 (ソルビン酸K、安息香酸ナトリウム)",
  ];

  if (!isOpen) return null;

  return (
    <>
      {/* 背景 */}
      <div
        className={`fixed inset-0 z-40 bg-black/10 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* 本体 */}
      <div
        className={`
          fixed bottom-0 left-1/2 z-50 mb-4 w-[341px] -translate-x-1/2 rounded-lg bg-white/80 p-4
          backdrop-blur-md shadow-2xl max-h-[90vh] overflow-y-auto
          transform transition-all duration-300
          ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"}
        `}
      >
        {/* タイトル */}
        <div className="relative mb-2">
          <h2 className="text-center text-lg font-bold text-text-base">マイフィルタ</h2>
          <button
            onClick={onClose}
            className="absolute right-0 top-0 flex h-8 w-8 items-center justify-center"
            aria-label="閉じる"
          >
            <div className="relative h-6 w-6">
              <span className="absolute left-1/2 top-0 h-6 w-[4px] -translate-x-1/2 rotate-45 rounded-full bg-primary"></span>
              <span className="absolute left-1/2 top-0 h-6 w-[4px] -translate-x-1/2 -rotate-45 rounded-full bg-primary"></span>
            </div>
          </button>
        </div>

        {/* ===== タブ ===== */}
        <div className="mb-3 flex justify-center gap-2">
          {(["self", "family"] as const).map((key) => {
            const isActive = activeTarget === key;
            const user = filters[key];

            return isActive && isEditingName ? (
              <div
                key={key}
                className="w-[136px] h-[40px] rounded-full border-3 border-primary flex items-center justify-center"
              >
                <input
                  autoFocus
                  value={user.name}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      [key]: { ...prev[key], name: e.target.value },
                    }))
                  }
                  onBlur={() => setIsEditingName(false)}
                  onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
                  className="w-full bg-transparent text-center outline-none text-sm font-bold text-primary"
                />
              </div>
            ) : (
              <button
                key={key}
                onClick={() => {
                  setActiveTarget(key);
                  setIsEditingName(false);
                }}
                onDoubleClick={() => isActive && setIsEditingName(true)}
                className={`w-[136px] h-[40px] rounded-full border-3 text-sm font-bold ${
                  isActive ? "border-primary text-primary" : "border-placeholder text-gray-400"
                }`}
              >
                {user.name}
              </button>
            );
          })}
        </div>

        {/* ===== アレルギー ===== */}
        <div className="border-t border-dashed border-text-base my-2" />
        <p className="text-sm font-bold text-text-base">アレルギー</p>
        <p className="text-xs text-text-base mb-2">選択したアレルゲンを含まない商品を探す</p>
        <div className="grid grid-cols-4 gap-3 mb-4">
          {allergyOptions.map((item) => {
            const active = allergies.includes(item.label);
            return (
              <button
                key={item.label}
                onClick={() => toggle("allergies", item.label)}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className={`relative flex items-center justify-center w-[60px] h-[60px] rounded-xl border-3 ${
                    active ? "border-primary" : "border-placeholder"
                  }`}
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
                onClick={() => toggle("restrictionSelected", opt)}
                className={`w-[136px] h-[54px] rounded-xl border-3 text-xs font-bold text-center whitespace-pre-line ${
                  active ? "border-primary text-primary" : "border-placeholder text-gray-400"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* ===== 栄養指標 ===== */}
        <div className="border-t border-dashed border-text-base my-2" />
        <p className="text-sm font-bold text-text-base mb-2">栄養指標</p>

        <div className="grid grid-cols-2 justify-items-center gap-3 mb-4">
          {nutritionOptions.map((opt) => {
            const active = nutritionSelected.includes(opt);
            return (
              <button
                key={opt}
                onClick={() => toggle("nutritionSelected", opt)}
                className={`w-[136px] h-[54px] rounded-xl border-3 text-xs font-bold ${
                  active ? "border-primary text-primary" : "border-placeholder text-gray-400"
                }`}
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
          {additivesOptions.map((item) => {
            const unchecked = uncheckedAdditives.includes(item);
            return (
              <button
                key={item}
                onClick={() => toggle("uncheckedAdditives", item)}
                className="block text-left text-xs text-text-base"
              >
                {unchecked ? "▢" : "✅"} {item}
              </button>
            );
          })}
        </div>

        {/* 更新 */}
        <div className="flex flex-col items-center gap-2">
          <Button
            onClick={handleUpdate}
            className="
              bg-primary
              px-10
              py-4
              text-sm
              font-bold
              text-white
            "
          >
            更新する
          </Button>

          {/* トースト */}
          <Toast message={message} visible={visible} />
        </div>
      </div>
    </>
  );
}
