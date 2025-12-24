"use client";

import { useState } from "react";
import Header from "../components/Header";
import FilterPopup from "../components/FilterPopup";
import ProductSearchForm from "../components/ProductSearchForm";
import Link from "next/link";

export default function CategoriesPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false); // ← ここで状態を定義

  const categories = [
    { id: 1, label: "加工食品（レトルト・缶詰など）" },
    { id: 2, label: "調味料・オイル" },
    { id: 3, label: "スイーツ・お菓子" },
    { id: 4, label: "飲料" },
    { id: 5, label: "パン・シリアル・穀物" },
    { id: 6, label: "冷凍食品" },
    { id: 7, label: "その他" },
  ];

  return (
    <div className="min-h-screen bg-bg-base">
      <Header onFilterClick={() => setIsFilterOpen(true)} />

      <main className="mx-auto max-w-[375px] px-4 py-6">
        {/* 検索フォーム */}
        <ProductSearchForm />

        <h2 className="mt-6 text-center text-lg font-bold text-accent tracking-wide">
          商品カテゴリ
        </h2>

        {/* 商品カテゴリ一覧 */}
        <div className="mt-4 rounded-lg bg-white px-4 py-2">
          {categories.map((category, index) => (
            <Link key={category.id} href={`/categories/${category.id}`} className="block group">
              <div
                className={`
          flex items-center justify-between py-3
          border-b border-dashed border-text-base
          ${index === categories.length - 1 ? "border-b-0" : ""}
        `}
              >
                <div className="flex items-center gap-3">
                  <span className="h-7 w-7 rounded-full bg-placeholder" />
                  <span
                    className="
                      text-sm text-text-base
                      transition-all duration-200 ease-out
                      group-hover:-translate-y-0.5
                      group-hover:font-medium
                      group-hover:tracking-wide
                    "
                  >
                    {category.label}
                  </span>
                </div>
                <span
                  className="
                    text-sm text-text-base
                    transition-transform duration-200
                    group-hover:-translate-y-0.5
                  "
                >
                  {">"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* フィルタポップアップ */}
      <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
    </div>
  );
}
