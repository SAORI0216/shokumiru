"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center">
      <main className="mx-auto max-w-[375px] px-4 py-6">
        <h1 className="text-lg font-semibold text-primary">成分かんたん比較アプリ</h1>
        <h1 className="text-lg font-semibold text-primary">しょくみる</h1>

        <div className="p-10 flex flex-col gap-4">
          <Link
            href="/login"
            className="
          rounded-md bg-accent
          px-4 py-2
          text-sm font-semibold text-white
          "
          >
            ログイン
          </Link>

          <Link href="#" className="px-4 py-2 text-sm font-semibold text-accent underline">
            アカウント新規登録
          </Link>
        </div>
      </main>
    </div>
  );
}
