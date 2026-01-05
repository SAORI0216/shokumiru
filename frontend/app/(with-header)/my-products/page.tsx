"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/app/components/ProductCard";
import Toast from "@/app/components/Toast";
import { useToast } from "@/app/hooks/useToast";

export default function MyProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { visible, message, showToast } = useToast();

  useEffect(() => {
    if (searchParams.get("registered") === "1") {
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
      <main className="px-4 py-6">
        <h2 className="text-center text-lg font-bold text-accent">登録商品一覧</h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </main>

      {/* トースト */}
      <Toast visible={visible} message={message} />
    </div>
  );
}
