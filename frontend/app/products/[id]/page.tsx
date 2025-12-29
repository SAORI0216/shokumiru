"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Header from "../../components/Header";
import FilterPopup from "../../components/FilterPopup";

const products = [
  {
    id: 101,
    name: "国産野菜のこくうまシチュー",
    imageUrl: undefined,
    allergens: ["落花生"],
    features: {
      glutenFree: true,
      vegan: true,
      lowSugar: true,
      noPreservatives: true,
    },
    ingredientsText:
      "野菜（じゃがいも（国産）、にんじん、たまねぎ）、小麦粉、植物油脂、砂糖、食塩、香辛料",
    nutritionText:
      "栄養成分表示（1袋あたり）\nエネルギー：180kcal\nたんぱく質：5.2g\n脂質：7.8g\n炭水化物：22.4g\n食塩相当量：2.1g",
    aiSummary:
      "パッケージの記載から、野菜を中心としたレトルトタイプのシチューと考えられます。温めてそのまま食べる商品です。",
  },
];

const FEATURE_LABELS: Record<string, string> = {
  glutenFree: "グルテンフリー",
  vegan: "ヴィーガン",
  lowSugar: "低糖質",
  noPreservatives: "保存料不使用",
};

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const productId = Number(params.id);

  const product = products.find((p) => p.id === productId);

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // ガード
  if (!product) {
    return (
      <div className="min-h-screen bg-bg-base">
        <Header onFilterClick={() => setIsFilterOpen(true)} />
        <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
        <main className="mx-auto max-w-[375px] px-4 py-6">
          <p className="text-sm text-text-base">商品が見つかりません</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-base">
      <Header onFilterClick={() => setIsFilterOpen(true)} />
      <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />

      <main className="mx-auto max-w-[375px] px-4 py-6">
        <h1 className="text-lg font-bold text-text-base">{product.name}</h1>

        {/* 商品画像 */}
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-48 w-full rounded object-cover"
          />
        ) : (
          <div className="h-48 w-full rounded bg-placeholder" />
        )}

        {/* アレルゲン情報 */}
        {product.allergens.length > 0 ? (
          <div className="mt-6">
            <p className="mb-2 text-sm font-bold text-red-600">⚠ この商品に含まれるアレルゲン</p>
            <div className="flex gap-3">
              {product.allergens.map((allergen) => (
                <div key={allergen} className="flex flex-col items-center gap-1">
                  <div className="h-10 w-10 rounded bg-placeholder" />
                  <span className="text-xs text-text-base">{allergen}</span>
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
            {Object.entries(product.features)
              .filter(([, enabled]) => enabled)
              .map(([key]) => (
                <span
                  key={key}
                  className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white"
                >
                  {FEATURE_LABELS[key]}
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
