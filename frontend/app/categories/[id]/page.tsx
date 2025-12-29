"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Header from "../../components/Header";
import FilterPopup from "../../components/FilterPopup";
import ProductSearchForm from "../../components/ProductSearchForm";
import ProductCard from "../../components/ProductCard"; // ← 追加

const categories = [
  { id: 1, name: "加工食品" },
  { id: 2, name: "調味料・オイル" },
  { id: 3, name: "スイーツ・お菓子" },
  { id: 4, name: "飲料" },
  { id: 5, name: "パン・シリアル・穀物" },
  { id: 6, name: "冷凍食品" },
  { id: 7, name: "その他" },
];

// mockデータ
const products = [
  { id: 101, name: "国産野菜のこくうまシチュー", imageUrl: "/dummy.png" },
  { id: 102, name: "トマトたっぷりパスタソース", imageUrl: "/dummy.png" },
  { id: 103, name: "やさしい甘さのコーンスープ", imageUrl: "/dummy.png" },
  { id: 104, name: "無添加!お豆グラタン", imageUrl: "/dummy.png" },
];

export default function CategoryDetailPage() {
  const params = useParams<{ id: string }>();
  const categoryId = Number(params.id);

  const category = categories.find((c) => c.id === categoryId);

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg-base">
      <Header onFilterClick={() => setIsFilterOpen(true)} />

      <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />

      <main className="mx-auto max-w-[375px] px-4 py-6">
        <ProductSearchForm
          onSearch={(keyword) => {
            console.log("検索キーワード:", keyword);
          }}
        />

        <h1 className="mt-4 mb-4 text-lg font-bold text-center text-accent">
          {category ? category.name : "該当するカテゴリがありません"}
        </h1>

        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              imageUrl={product.imageUrl}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
