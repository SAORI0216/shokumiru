"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export type Allergen = {
  key: string;
  label: string;
};
export type Product = {
  id: number;
  name: string;
  imageUrl?: string | null;
  allergens: Allergen[];
  features: Record<string, boolean>;
  ingredientsText: string;
  nutritionText: string;
  aiSummary?: string | null;
};

const FEATURE_LABELS: Record<string, string> = {
  vegan: "ヴィーガン",
  glutenfree: "グルテンフリー",
  low_carb: "低糖質",
  low_fat: "低脂質",
  high_protein: "高たんぱく",
  low_calorie: "低カロリー",
};

const NEGATIVE_FEATURES = {
  sodium_nitrite: "発色剤なし",
  artificial_sweeteners: "合成甘味料なし",
  synthetic_colorings: "合成着色料なし",
  preservatives: "合成保存料なし",
} as const;

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const productId = Number(params.id);
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/products/${productId}`);
        if (!res.ok) {
          console.error("Failed to fetch product");
          return;
        }
        const data: Product = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product", error);
      }
    };
    fetchProduct();
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen bg-bg-base">
        <main className="px-4 py-4">
          <p className="text-sm text-text-base">読み込み中...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-base">
      <main className="px-4 py-4">
        <div className="mb-2 flex items-center gap-1">
          <button
            onClick={() => router.back()}
            aria-label="戻る"
            className="
              flex items-center justify-center
              p-2
              text-sm font-bold text-text-base
              rounded-full
              transition
              duration-200
              hover:text-text-base/70
              hover:-translate-x-0.5
              active:scale-95
            "
          >
            &lt;
          </button>

          <h1 className="text-lg font-bold text-text-base truncate">{product.name}</h1>
        </div>

        {/* 商品画像 */}
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full aspect-[4/3] rounded object-cover"
          />
        ) : (
          <div className="w-full aspect-[4/3] rounded bg-placeholder" />
        )}

        {/* アレルゲン情報 */}
        {product.allergens.length > 0 ? (
          <div className="mt-6">
            <p className="mb-2 text-sm font-bold text-red-600">⚠ この商品に含まれるアレルゲン</p>
            <div className="flex gap-3">
              {product.allergens.map((allergen) => (
                <div key={allergen.key} className="flex flex-col items-center gap-1">
                  <img
                    src={`/allergy/${allergen.key}.png`}
                    alt={allergen.label}
                    className="h-10 w-10 object-contain"
                  />
                  <span className="text-xs text-text-base">{allergen.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <p className="mb-2 text-sm font-bold text-text-base">アレルゲン情報</p>
            <p className="text-sm text-text-base">特定のアレルゲンは確認されていません</p>
          </div>
        )}

        <hr className="my-6 border-dashed border-text-base/30" />

        {/* 特徴タグ */}
        <div className="mt-6">
          <p className="mb-2 text-sm font-bold text-text-base">この商品の特徴</p>
          <div className="flex flex-wrap gap-2">
            {/* true のときに出すタグ */}
            {Object.entries(product.features)
              .filter(([key, enabled]) => enabled && FEATURE_LABELS[key])
              .map(([key]) => (
                <span
                  key={key}
                  className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white"
                >
                  {FEATURE_LABELS[key]}
                </span>
              ))}

            {/* false のときに出す「不使用」タグ */}
            {Object.entries(NEGATIVE_FEATURES)
              .filter(([key]) => product.features[key] === false)
              .map(([key, label]) => (
                <span
                  key={key}
                  className="
  rounded-full
  border border-accent
  bg-white
  px-3 py-1
  text-xs font-semibold
  text-accent
"
                >
                  {label}
                </span>
              ))}
          </div>
        </div>

        <hr className="my-6 border-dashed border-text-base/30" />

        {/* 原材料名 */}
        <div className="mt-6">
          <p className="mb-2 text-sm font-bold text-text-base">原材料名</p>
          <div className="rounded-lg bg-white p-3">
            <p className="whitespace-pre-wrap text-sm text-text-base">{product.ingredientsText}</p>
          </div>
        </div>

        {/* 栄養成分表示 */}
        <div className="mt-6">
          <p className="mb-2 text-sm font-bold text-text-base">栄養成分表示</p>
          <div className="rounded-lg bg-white p-3">
            <p className="whitespace-pre-wrap text-sm text-text-base">{product.nutritionText}</p>
          </div>
        </div>

        {/* 補足情報（AI要約） */}
        {product.aiSummary && (
          <>
            <div className="mt-6 rounded-lg border border-dashed border-text-base/40 bg-white/60 p-3">
              <p className="mb-1 text-sm font-bold text-text-base">AIによるこの商品の補足情報</p>
              <p className="text-sm leading-relaxed text-text-base">{product.aiSummary}</p>
            </div>

            <p className="mt-2 text-xs text-text-base/80">
              ※ この商品の情報は、AIがパッケージ画像から読み取った情報をもとに、
              参考としてまとめています。内容は目安としてご確認ください。
            </p>
          </>
        )}
      </main>
    </div>
  );
}
