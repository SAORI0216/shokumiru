"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/app/components/Button";
import AuthGuard from "@/app/components/AuthGuard";

export default function Cancel() {
  const router = useRouter();

  return (
    <AuthGuard>
      <div
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/bg-premium.jpg')" }}
      >
        <div className="absolute inset-0 bg-white/10" />
        <div className="relative z-10 px-4 pt-6">
          {/*ロゴ*/}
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
          <main className="flex min-h-[calc(100vh-80px)] items-start justify-center pt-16">
            <div className="mx-auto w-full max-w-[320px] min-h-[380px] rounded-xl bg-white/95 px-6 pt-10 pb-10 shadow-md animate-fade-in text-center flex flex-col">
              {/*キャンセルアイコン*/}
              <div className="mb-8 flex justify-center">
                 <Image
                  src="/images/cancel.png"
                  alt="cancel"
                  width={110}
                  height={110}
                />
              </div> 
              {/* メッセージ */}
              <p className="mb-14 text-sm font-bold text-text-base">お支払いがキャンセルされました。</p>
              {/* ボタン */}
              <div className="mt-auto space-y-3">
                {/* 会員登録ページへ */}
                <Button
                  onClick={() => router.push("/premium")}
                  className="w-full px-6 py-3 rounded-xl bg-accent text-white"
                >
                  会員登録ページへ戻る
                </Button>
                {/* TOPページへ */}
                <Button
                  onClick={() => router.push("/categories")}
                  className="w-full px-6 py-3 rounded-xl bg-primary text-white"
                >
                  TOPページへ戻る
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
