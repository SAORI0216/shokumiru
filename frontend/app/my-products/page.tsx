"use client";

import Header from "../components/Header";
import ProductCard from "../components/ProductCard";

export default function MyProductsPage() {
  // 仮のモックデータ（後でDB/APIに置き換え）
  const products = [
    { id: 1, name: "有機トマトソース" },
    { id: 2, name: "オーガニッククッキー" },
    { id: 3, name: "国産無調整豆乳" },
    { id: 4, name: "プラントベースのスパイシートマトカレー" },
  ];

  return (
    <div className="min-h-screen bg-bg-base">
      {/* ===== ヘッダー ===== */}
      <Header />

      <main className="mx-auto max-w-[375px] px-4 py-6">
        {/* ===== タイトル ===== */}
        <h2 className="text-center text-lg font-bold text-accent tracking-wide">登録商品一覧</h2>

        {/* ===== 商品一覧 ===== */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} id={product.id} name={product.name} />
          ))}
        </div>
      </main>
    </div>
  );
}
