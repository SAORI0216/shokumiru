"use client";

import { useRouter } from "next/navigation";
import Button from "../components/Button";

export default function PremiumPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center px-4">
      <div className="w-full max-w-[375px] rounded-xl bg-white px-6 py-10 text-center shadow-sm">
        <h1 className="mb-6 text-xl font-bold text-primary">決済ページ</h1>

        <p className="mb-8 text-sm text-text-base">※ 現在準備中です</p>

        {/* 前のページに戻るボタン */}
        <Button className="w-full rounded-xl bg-primary" onClick={() => router.back()}>
          前のページに戻る
        </Button>
      </div>
    </div>
  );
}
