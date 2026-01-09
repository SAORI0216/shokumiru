"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/app/components/ProductCard";
import Toast from "@/app/components/Toast";
import { useToast } from "@/app/hooks/useToast";
import { getAuth } from "firebase/auth";

type Product = {
  id: number;
  product_name: string;
  front_image_url: string | null;
};

export default function MyProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { visible, message, showToast } = useToast();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // ===== 登録完了トースト =====
  useEffect(() => {
    if (searchParams.get("new")) {
      showToast("登録しました！");
      router.replace("/my-products");
    }
  }, [searchParams, showToast, router]);

  // ===== 商品一覧取得 =====
  useEffect(() => {
    async function fetchProducts() {
      try {
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) return;

        const idToken = await user.getIdToken();

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/me/products`, {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        });

        if (!res.ok) throw new Error();

        const data = await res.json();
        setProducts(data.products);
      } catch (e) {
        console.error(e);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-bg-base">
      <main className="px-4 py-6">
        <h2 className="text-center text-lg font-bold text-accent">登録商品一覧</h2>

        {loading ? (
          <p className="mt-6 text-center">読み込み中...</p>
        ) : products.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-4">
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
          <p className="mt-6 text-center text-gray-500">登録された商品がありません</p>
        )}
      </main>

      {/* トースト */}
      <Toast visible={visible} message={message} />
    </div>
  );
}
