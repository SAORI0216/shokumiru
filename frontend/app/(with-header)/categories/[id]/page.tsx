"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProductSearchForm from "@/app/components/ProductSearchForm";
import ProductCard from "@/app/components/ProductCard";
import { useFilter } from "@/app/context/FilterContext";

const categories = [
  { id: 1, name: "お惣菜（レトルト・缶詰など）" },
  { id: 2, name: "調味料・オイル" },
  { id: 3, name: "スイーツ・お菓子" },
  { id: 4, name: "飲料" },
  { id: 5, name: "パン・シリアル・穀物" },
  // { id: 6, name: "冷凍食品" },
  { id: 7, name: "その他" },
];

type Product = {
  id: number;
  product_name: string;
  front_image_url: string | null;
};

export default function CategoryDetailPage() {
  const params = useParams<{ id: string }>();
  const categoryId = Number(params.id);
  const router = useRouter();

  const { filterId } = useFilter(); // ★ FilterContext から取得

  const category = categories.find((c) => c.id === categoryId);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // ★ URL を組み立て（filter_id を付与）
        const url = new URL(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/categories/${categoryId}/products`
        );

        if (filterId) {
          url.searchParams.set("filter_id", String(filterId));
        }

        const res = await fetch(url.toString());
        if (!res.ok) {
          throw new Error("APIエラーです");
        }

        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("商品データの取得に失敗しました", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId, filterId]); // ★ filterId が変わったら再取得

  return (
    <div className="min-h-screen bg-bg-base">
      <main className="mx-auto max-w-[375px] px-4 py-6">
        {/* 検索フォーム */}
        <ProductSearchForm
          onSearch={(keyword) => {
            console.log("検索キーワード:", keyword);
          }}
        />

        <div className="relative mt-4 mb-4 flex items-center justify-center">
          {/* 戻るボタン */}
          <button
            onClick={() => router.back()}
            className="
              absolute left-0
              p-2
              text-accent text-sm font-bold
              transition
              hover:opacity-70
              hover:-translate-x-0.5
            "
            aria-label="戻る"
          >
            &lt;
          </button>

          {/* カテゴリ名 */}
          <h1 className="text-lg font-bold text-accent text-center">
            {category ? category.name : "該当するカテゴリがありません"}
          </h1>
        </div>

        {/* 商品グリッド */}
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
