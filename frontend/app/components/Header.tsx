"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "./Button";
import { logout } from "@/app/features/auth/logout";

type HeaderProps = {
  onFilterClick?: () => void;
  selectedFilterName?: string;
};

export default function Header({ onFilterClick, selectedFilterName }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const handleNavigate = (path: string) => {
    setMenuOpen(false);
    router.push(path);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setMenuOpen(false);
      router.push("/login");
    } catch (error) {
      console.error("ログアウト失敗:", error);
    }
  };

  return (
    <>
      {/* ===== ヘッダー ===== */}
      <header className="w-full bg-white px-4 py-2 shadow-sm">
        {/* 上段: ロゴ（左）、選択中フィルタ名（右） */}
        <div className="flex justify-between items-center mb-2">
          {/* ロゴ */}
          <button
            onClick={() => handleNavigate("/categories")}
            className="flex items-center transition-opacity hover:opacity-80"
            aria-label="トップへ戻る"
          >
            <Image
              src="/images/logo-header.png"
              alt="しょくみる ロゴ"
              width={160}
              height={0}
              style={{ height: "auto" }}
              priority
            />
          </button>

          {/* 選択中のフィルタ名 */}
          {selectedFilterName && (
            <span className="text-sm text-text-base/90 font-medium">
              {selectedFilterName} さんのフィルタ
            </span>
          )}
        </div>

        {/* マイフィルタボタン */}
        <div className="mt-1 flex w-full items-center justify-between px-1">
          <Button
            onClick={onFilterClick}
            className="w-[260px] bg-primary text-white px-4 py-2.5 text-sm"
          >
            マイフィルタをカスタマイズ
          </Button>

          {/* プルダウンアイコン */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-12 w-13 flex-col items-center justify-center gap-[5px] rounded-xl bg-white"
            aria-label="メニュー"
          >
            <span
              className={`h-[9px] w-12 rounded-full bg-bg-menu transition-all duration-300 ease-out ${
                menuOpen ? "translate-y-[15px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[9px] w-12 rounded-full bg-bg-menu transition-all duration-300 ease-out ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[9px] w-12 rounded-full bg-bg-menu transition-all duration-300 ease-out ${
                menuOpen ? "-translate-y-[15px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* ===== 背景フェード ===== */}
      <div
        className={`fixed inset-0 z-40 bg-black/10 transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* ===== プルダウンメニュー ===== */}
      <div
        className={`
          fixed top-[70px] left-1/2 -translate-x-1/2 z-50 w-full max-w-[375px]
          bg-bg-menu/95 px-6 pt-14 pb-12
          shadow-lg transform transition-all duration-300
          ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8 pointer-events-none"}
          h-[calc(100vh-70px)] overflow-y-auto
        `}
      >
        {/* 閉じるボタン */}
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute right-4 top-2 flex h-10 w-10 items-center justify-center"
          aria-label="メニューを閉じる"
        >
          <div className="relative h-6 w-6">
            <span className="absolute left-1/2 top-0 h-6 w-[4px] -translate-x-1/2 rotate-45 rounded-full bg-primary"></span>
            <span className="absolute left-1/2 top-0 h-6 w-[4px] -translate-x-1/2 -rotate-45 rounded-full bg-primary"></span>
          </div>
        </button>

        {/* 2×2 メニューボタン */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            className="bg-primary text-white px-4 py-2 text-sm"
            onClick={() => handleNavigate("/register-product")}
          >
            商品を登録
          </Button>

          <Button
            className="bg-white border-2 border-primary text-primary px-4 py-2 text-sm"
            onClick={() => handleNavigate("/my-products")}
          >
            登録した
            <br />
            商品一覧
          </Button>

          <Button
            className="h-14 bg-white border-2 border-primary text-primary px-4 py-2 text-sm"
            onClick={handleLogout}
          >
            ログアウト
          </Button>

          <Button
            className="h-14 bg-white border-2 border-accent text-accent px-4 py-2 text-sm"
            onClick={() => handleNavigate("/categories")}
          >
            TOPに戻る
          </Button>
        </div>

        {/* 区切り線 */}
        <hr className="my-8 border-t border-dashed border-text-base/40" />

        {/* プレミアム案内 */}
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
            className="w-full bg-primary text-white px-6 py-3"
            onClick={() => handleNavigate("/premium")}
          >
            プレミアム会員になる！
          </Button>
        </div>
      </div>
    </>
  );
}
