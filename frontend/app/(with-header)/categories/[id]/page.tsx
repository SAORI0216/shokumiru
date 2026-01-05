// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import Header from "../../components/Header";
// import FilterPopup from "../../components/FilterPopup";
// import ProductSearchForm from "../../components/ProductSearchForm";
// import ProductCard from "../../components/ProductCard"; // ← 追加

// const categories = [
//   { id: 1, name: "加工食品" },
//   { id: 2, name: "調味料・オイル" },
//   { id: 3, name: "スイーツ・お菓子" },
//   { id: 4, name: "飲料" },
//   { id: 5, name: "パン・シリアル・穀物" },
//   { id: 6, name: "冷凍食品" },
//   { id: 7, name: "その他" },
// ];
// type Product = {
//   id: number;
//   product_name: string;
//   front_image_url: string | null;
// };
// export default function CategoryDetailPage() {
//   const params = useParams<{ id: string }>();
//   const categoryId = Number(params.id);

//   const category = categories.find((c) => c.id === categoryId);

//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/categories/${categoryId}`);

//         if (!res.ok) {
//           throw new Error("APIエラーです");
//         }

//         const data = await res.json();
//         setProducts(data.products);
//       } catch (error) {
//         console.error("商品データの取得に失敗しました", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [categoryId]);

//   return (
//     <div className="min-h-screen bg-bg-base">
//       <Header onFilterClick={() => setIsFilterOpen(true)} />

//       <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />

//       <main className="mx-auto max-w-[375px] px-4 py-6">
//         <ProductSearchForm
//           onSearch={(keyword) => {
//             console.log("検索キーワード:", keyword);
//           }}
//         />

//         <h1 className="mt-4 mb-4 text-lg font-bold text-center text-accent">
//           {category ? category.name : "該当するカテゴリがありません"}
//         </h1>

//         {loading ? (
//           <p className="text-center">読み込み中...</p>
//         ) : (
//           <div className="grid grid-cols-2 gap-4">
//             {products.map((product) => (
//               <ProductCard
//                 key={product.id}
//                 id={product.id}
//                 name={product.product_name}
//                 imageUrl={product.front_image_url ?? "/dummy.png"}
//               />
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductSearchForm from "@/app/components/ProductSearchForm";
import ProductCard from "@/app/components/ProductCard";

const categories = [
  { id: 1, name: "加工食品" },
  { id: 2, name: "調味料・オイル" },
  { id: 3, name: "スイーツ・お菓子" },
  { id: 4, name: "飲料" },
  { id: 5, name: "パン・シリアル・穀物" },
  { id: 6, name: "冷凍食品" },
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

  const category = categories.find((c) => c.id === categoryId);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/categories/${categoryId}`);
        if (!res.ok) {
          throw new Error("APIエラーです");
        }
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("商品データの取得に失敗しました", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryId]);

  return (
    <div className="min-h-screen bg-bg-base">
      <main className="mx-auto max-w-[375px] px-4 py-6">
        {/* 検索フォーム */}
        <ProductSearchForm
          onSearch={(keyword) => {
            console.log("検索キーワード:", keyword);
          }}
        />

        {/* カテゴリ名 */}
        <h1 className="mt-4 mb-4 text-lg font-bold text-center text-accent">
          {category ? category.name : "該当するカテゴリがありません"}
        </h1>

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
