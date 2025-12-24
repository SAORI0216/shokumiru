"use client";

import { useState } from "react";

type HeaderProps = {
  onFilterClick?: () => void;
};

export default function Header({ onFilterClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white px-4 py-5 shadow-sm">
      <div className="mx-auto max-w-[375px]">
        {/* タイトル */}
        <h1 className="text-center text-xl font-bold text-primary leading-tight">
          成分かんたん比較アプリ
          <br />
          しょくみる
        </h1>

        {/* ボタンエリア */}
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={onFilterClick} // ここを追加
            className="flex-1 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white"
          >
            マイフィルタをカスタマイズ
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="ml-3 flex h-12 w-12 items-center justify-center rounded-lg bg-bg-menu"
          >
            <span className="text-2xl text-text-base">☰</span>
          </button>
        </div>

        {/* ハンバーガーメニュー */}
        {menuOpen && (
          <div className="mt-3 rounded-lg bg-white shadow-md">
            <ul className="text-sm text-text-base">
              <li className="px-4 py-3 hover:bg-bg-menu">商品を登録</li>
              <li className="px-4 py-3 hover:bg-bg-menu">登録した商品一覧</li>
              <li className="px-4 py-3 hover:bg-bg-menu">フィルタを管理</li>
              <li className="px-4 py-3 hover:bg-bg-menu">TOPに戻る</li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
