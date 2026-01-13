"use client";

import ProductSearchForm from "@/app/components/ProductSearchForm";
import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { useUser } from "@/app/features/auth/useUser";

export default function CategoriesPage() {
  const { firebaseUser, appUser, loading } = useUser();

  useEffect(() => {
    if (!loading) {
      console.log("firebaseUser:", firebaseUser);
      console.log("appUser:", appUser);
      console.log("appUser.id:", appUser?.id);
    }
  }, [loading, firebaseUser, appUser]);

  const categories = [
    {
      id: 1,
      label: "お惣菜（レトルト・缶詰など）",
      icon: "/categories/categories-icon1.png",
    },
    { id: 2, label: "調味料・オイル", icon: "/categories/categories-icon2.png" },
    { id: 3, label: "スイーツ・お菓子", icon: "/categories/categories-icon3.png" },
    { id: 4, label: "飲料", icon: "/categories/categories-icon4.png" },
    { id: 5, label: "パン・シリアル・穀物", icon: "/categories/categories-icon5.png" },
    // { id: 6, label: "冷凍食品", icon: "/categories/categories-icon6.png" },
    { id: 7, label: "その他", icon: "/categories/categories-icon7.png" },
  ];

  return (
    <div className="min-h-screen bg-bg-base">
      <main className="px-4 py-6">
        {/* 検索フォーム */}
        <ProductSearchForm />

        <h2 className="mt-6 text-center text-lg font-bold text-accent tracking-wide">
          商品カテゴリ
        </h2>

        {/* 商品カテゴリ一覧 */}
        <div className="mt-4 rounded-lg bg-white px-4 py-2 shadow-md">
          {categories.map((category, index) => (
            <Link key={category.id} href={`/categories/${category.id}`} className="block group">
              <div
                className={`
          flex items-center justify-between py-3
          border-b border-dashed border-text-base
          ${index === categories.length - 1 ? "border-b-0" : ""}
        `}
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={category.icon}
                    alt={category.label}
                    width={32}
                    height={32}
                    className="
                      rounded-full
                      opacity-80
                      transition-all duration-200
                      group-hover:opacity-100
                      group-hover:-translate-y-0.5
                    "
                  />
                  <span
                    className="
                      text-sm text-text-base
                      transition-all duration-200 ease-out
                      group-hover:-translate-y-0.5
                      group-hover:font-medium
                      group-hover:text-text-base/90
                    "
                  >
                    {category.label}
                  </span>
                </div>
                <span
                  className="
                    text-sm text-text-base
                    transition-transform duration-200
                    group-hover:-translate-y-0.5
                    group-hover:font-medium
                    group-hover:text-text-base/90
                  "
                >
                  {">"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
