"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import FilterPopup from "../components/FilterPopup";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";

export default function MyProductsPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const { visible, message, showToast } = useToast();

  useEffect(() => {
    const newProductId = searchParams.get("new");

    if (newProductId) {
      showToast("登録しました！");
      router.replace("/my-products");
    }
  }, [searchParams, showToast, router]);

  const products = [
    { id: 1, name: "有機トマトソース" },
    { id: 2, name: "オーガニッククッキー" },
    { id: 3, name: "国産無調整豆乳" },
    { id: 4, name: "プラントベースのスパイシートマトカレー" },
  ];

  return (
    <div className="min-h-screen bg-bg-base">
      <Header onFilterClick={() => setIsFilterOpen(true)} />

      <main className="mx-auto max-w-[375px] px-4 py-6">
        <h2 className="text-center text-lg font-bold text-accent">登録商品一覧</h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </main>

      <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />

      {/* 🔑 これが無いと一生表示されない */}
      <Toast visible={visible} message={message} />
    </div>
  );
}
