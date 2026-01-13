"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import Button from "@/app/components/Button";
import Toast from "./Toast";
import { useToast } from "../hooks/useToast";
import { FilterData } from "@/app/lib/types/filter";
import { saveUserFilter } from "@/app/features/filter/filterApi";
import { useFilter } from "@/app/context/FilterContext";

type ApiFilter = {
  id: number;
  filter_name: string;
  filters: FilterData;
};

type FilterPopupProps = {
  isOpen: boolean;
  onClose: () => void;
  userFilters: ApiFilter[];
};

const allergyOptions = [
  { label: "たまご", key: "egg", src: "/allergy/egg.png" },
  { label: "乳", key: "milk", src: "/allergy/milk.png" },
  { label: "小麦", key: "wheat", src: "/allergy/wheat.png" },
  { label: "そば", key: "buckwheat", src: "/allergy/buckwheat.png" },
  { label: "落花生", key: "peanut", src: "/allergy/peanut.png" },
  { label: "えび", key: "shrimp", src: "/allergy/shrimp.png" },
  { label: "かに", key: "crab", src: "/allergy/crab.png" },
  { label: "くるみ", key: "walnut", src: "/allergy/walnut.png" },
];

const restrictionOptions = [
  { label: "グルテンフリー", key: "glutenfree" },
  { label: "ヴィーガン\n（動物性不使用）", key: "vegan" },
];

const nutritionOptions = [
  { label: "低糖質", key: "low_carb" },
  { label: "低脂質", key: "low_fat" },
  { label: "高タンパク", key: "high_protein" },
  { label: "低カロリー", key: "low_calorie" },
];

const additivesOptions = [
  { label: "亜硝酸ナトリウム (発色剤)", key: "sodium_nitrite" },
  {
    label: "人工甘味料 (アスパルテーム、アセスルファムK、スクラロースなど)",
    key: "artificial_sweeteners",
  },
  { label: "合成着色料 (赤色〇号、黄色〇号など)", key: "synthetic_colorings" },
  { label: "合成保存料 (ソルビン酸K、安息香酸ナトリウム)", key: "preservatives" },
];

type UIFilter = {
  allergies: string[];
  restrictionSelected: string[];
  nutritionSelected: string[];
  uncheckedAdditives: string[];
};

export default function FilterPopup({ isOpen, onClose, userFilters }: FilterPopupProps) {
  const { visible, message, showToast } = useToast();
  const { filterId, setFilterId } = useFilter();

  const [localFilters, setLocalFilters] = useState<ApiFilter[]>(userFilters);
  const selectedFilter = localFilters.find((f) => f.id === filterId);
  const [editFilter, setEditFilter] = useState<UIFilter | null>(null);
  const [showPopup, setShowPopup] = useState(isOpen);

  // 開閉アニメーション
  useEffect(() => {
    if (isOpen) {
      setShowPopup(true);
      setFilterId(null); // ユーザー選択画面から開始
      setEditFilter(null);
    } else {
      const timer = setTimeout(() => setShowPopup(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, setFilterId]);

  // フィルタ選択時にUI用データを生成
  useEffect(() => {
    if (!selectedFilter) return;

    const f = selectedFilter.filters;
    setEditFilter({
      allergies: allergyOptions.filter((a) => f[a.key]).map((a) => a.label),
      restrictionSelected: restrictionOptions.filter((r) => f[r.key]).map((r) => r.label),
      nutritionSelected: nutritionOptions.filter((n) => f[n.key]).map((n) => n.label),
      uncheckedAdditives: [],
    });
  }, [selectedFilter?.id]);

  const toggle = (key: keyof UIFilter, value: string) => {
    if (!editFilter) return;
    setEditFilter((prev) => ({
      ...prev!,
      [key]: prev![key].includes(value)
        ? prev![key].filter((v) => v !== value)
        : [...prev![key], value],
    }));
  };

  const handleUpdate = async () => {
    if (!selectedFilter || !editFilter) return;
    try {
      await saveUserFilter({
        id: selectedFilter.id,
        filterName: selectedFilter.filter_name,
        filter: editFilter,
      });
      showToast("更新しました！");
      setLocalFilters((prev) =>
        prev.map((f) => (f.id === selectedFilter.id ? { ...f, filters: editFilter } : f))
      );
    } catch (err) {
      console.error(err);
      showToast("更新に失敗しました");
    }
  };

  if (!showPopup) return null;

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
        className={`fixed top-10 left-1/2 z-50 w-[341px] -translate-x-1/2 rounded-lg bg-white/80 p-4
          backdrop-blur-md shadow-2xl max-h-[calc(100vh-88px-40px)]
          overflow-y-auto transition-all duration-500
          ${isOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        {/* タイトル + 閉じるボタン */}
        <div className="relative mb-4">
          <h2 className="text-center text-lg font-bold text-text-base">
            {selectedFilter ? `${selectedFilter.filter_name}さんのフィルタ` : "ユーザーを選択する"}
          </h2>
          {!selectedFilter && (
            <p className="mt-1 text-center text-[12px] text-text-base">
              ※登録できるのは最大2人までです
            </p>
          )}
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

        {/* ユーザー選択画面 */}
        {!selectedFilter && (
          <div className="flex flex-col gap-2 mb-4">
            {localFilters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterId(f.id)}
                className="w-full rounded-xl border-3 border-gray-300 bg-white py-2 text-center text-sm font-bold hover:border-primary transition"
              >
                {f.filter_name}さん
              </button>
            ))}
          </div>
        )}

        {/* フィルタ編集画面 */}
        {selectedFilter && editFilter && (
          <>
            {/* アレルギー */}
            <div className="border-t border-dashed border-text-base my-2" />
            <p className="text-sm font-bold text-text-base">アレルギー</p>
            <p className="text-xs text-text-base mb-2">選択したアレルゲンを含まない商品を探す</p>

            <div className="grid grid-cols-4 gap-3 mb-4">
              {allergyOptions.map((item) => {
                const active = editFilter.allergies.includes(item.label);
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

            {/* 制限メニュー */}
            <div className="border-t border-dashed border-text-base my-2" />
            <p className="text-sm font-bold text-text-base mb-2">制限メニュー</p>
            <div className="flex justify-center gap-3 mb-4">
              {restrictionOptions.map((opt) => {
                const active = editFilter.restrictionSelected.includes(opt.label);
                return (
                  <button
                    key={opt.label}
                    onClick={() => toggle("restrictionSelected", opt.label)}
                    className={`w-[136px] h-[54px] rounded-xl border-3 text-xs font-bold text-center whitespace-pre-line ${
                      active ? "border-primary text-primary" : "border-placeholder text-gray-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* 栄養指標 */}
            <div className="border-t border-dashed border-text-base my-2" />
            <p className="text-sm font-bold text-text-base mb-2">栄養指標</p>
            <div className="grid grid-cols-2 justify-items-center gap-3 mb-4">
              {nutritionOptions.map((opt) => {
                const active = editFilter.nutritionSelected.includes(opt.label);
                return (
                  <button
                    key={opt.label}
                    onClick={() => toggle("nutritionSelected", opt.label)}
                    className={`w-[136px] h-[54px] rounded-xl border-3 text-xs font-bold ${
                      active ? "border-primary text-primary" : "border-placeholder text-gray-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* 添加物 */}
            <div className="border-t border-dashed border-text-base my-2" />
            <p className="text-sm font-bold text-text-base mb-1">添加物</p>
            <p className="text-xs text-text-base mb-2">選択された添加物を含まない商品を探す</p>
            <div className="space-y-1 mb-4">
              {additivesOptions.map((item) => {
                const active = editFilter.uncheckedAdditives.includes(item.label);
                return (
                  <button
                    key={item.label}
                    onClick={() => toggle("uncheckedAdditives", item.label)}
                    className="block text-left text-xs text-text-base"
                  >
                    {active ? "▢" : "✅"} {item.label}
                  </button>
                );
              })}
            </div>

            {/* 更新ボタン */}
            <div className="flex flex-col items-center gap-2">
              <Button
                onClick={handleUpdate}
                className="bg-primary px-10 py-4 text-sm font-bold text-white"
              >
                更新する
              </Button>
              <Toast visible={visible} message={message} />
            </div>
          </>
        )}
      </div>
    </>
  );
}
