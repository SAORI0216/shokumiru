"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProductSearchForm from "@/app/components/ProductSearchForm";
import ProductCard from "@/app/components/ProductCard";

type Product = {
  id: number;
  product_name: string;
  front_image_url: string | null;
};

export default function SearchPage() {
  const params = useSearchParams();
  const keyword = params.get("q") || "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!keyword) return;

    const fetchProducts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/products?name=${keyword}`);
        if (!res.ok) {
          throw new Error("APIエラーです");
        }
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("検索結果の取得に失敗しました", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [keyword]);

  return (
    <div className="min-h-screen bg-bg-base">
      <main className="mx-auto max-w-[375px] px-4 py-6">
        {/* 🔍 検索フォーム */}
        <ProductSearchForm />

        {/* 🏷 検索タイトル */}
        <h1 className="mt-4 mb-4 text-lg font-bold text-center text-accent">
          検索ワード"{keyword}"
        </h1>

        {/* 🧱 商品グリッド */}
        {loading ? (
          <p className="text-center">読み込み中...</p>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.product_name}
                imageUrl={product.front_image_url ?? "/dummy.png"}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">商品が見つかりませんでした</p>
        )}
      </main>
    </div>
  );
}
