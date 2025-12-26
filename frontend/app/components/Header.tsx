"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";

type HeaderProps = {
  onFilterClick?: () => void;
};

export default function Header({ onFilterClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  // メニューを閉じて遷移する共通関数
  const handleNavigate = (path: string) => {
    setMenuOpen(false);
    router.push(path);
  };

  return (
    <>
      {/* ===== ヘッダー ===== */}
      <header className="w-full bg-white px-4 py-5 shadow-sm">
        <div className="mx-auto max-w-[375px]">
          <h1 className="text-center text-xl font-bold text-primary leading-tight">
            成分かんたん比較アプリ
            <br />
            しょくみる
          </h1>

          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={onFilterClick}
              className="flex-1 rounded-xl bg-primary px-6 py-3 text-base font-semibold text-white"
            >
              マイフィルタをカスタマイズ
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="ml-3 flex h-12 w-12 items-center justify-center rounded-xl bg-bg-menu"
            >
              <span className="text-2xl text-text-base">☰</span>
            </button>
          </div>
        </div>
      </header>

      {/* ===== プルダウンメニュー ===== */}
      {menuOpen && (
        <div
          className="
            fixed left-0 top-[120px] z-50 w-full
            bg-bg-menu/95
            px-6 py-8
          "
        >
          <div className="mx-auto max-w-[375px] px-2">
            {/* ===== 2×2 メニューボタン ===== */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                className="bg-primary px-4 py-2 text-sm rounded-xl"
                onClick={() => handleNavigate("/register-product")}
              >
                商品を登録
              </Button>

              <Button
                className="bg-primary px-4 py-2 text-sm rounded-xl"
                onClick={() => handleNavigate("/my-products")}
              >
                登録した
                <br />
                商品一覧
              </Button>

              <Button
                className="bg-primary px-4 py-2 text-sm rounded-xl"
                onClick={() => handleNavigate("/filters")}
              >
                フィルタを
                <br />
                管理
              </Button>

              <Button
                className="bg-accent px-4 py-2 text-sm rounded-xl"
                onClick={() => handleNavigate("/categories")}
              >
                TOPに戻る
              </Button>
            </div>

            {/* ===== 区切り線 ===== */}
            <hr className="my-8 border-t border-dashed border-text-base/40" />

            {/* ===== プレミアム案内 ===== */}
            <div className="px-2 text-text-base text-sm leading-relaxed">
              <h2 className="mb-4 text-base font-semibold text-primary text-center">
                ⭐ プレミアム会員について ⭐
              </h2>

              <p className="mb-3">
                プレミアム会員になると、さらに細かいフィルタの設定が可能になります！例えば…
              </p>

              <ul className="mb-4 list-disc pl-5">
                <li>特定品目以外のアレルギー項目</li>
                <li>制限メニューを増やす</li>
                <li>避けたい添加物を増やす</li>
              </ul>

              <p className="mb-6">
                もっと希望にアジャストしたフィルタを設定して、食品のリサーチをしたい方へ！
              </p>

              <Button
                className="
                  w-full
                  bg-primary
                  rounded-xl
                  px-6 py-3
                  text-center
                "
                onClick={() => handleNavigate("/premium")}
              >
                プレミアム会員になる！
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
