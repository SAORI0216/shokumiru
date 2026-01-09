// "use client";

// import { useRouter } from "next/navigation";
// import Button from "../components/Button";

// export default function PremiumPage() {
//   const router = useRouter();

//   return (
//     <div className="min-h-screen bg-bg-base flex items-center justify-center px-4">
//       <div className="w-full max-w-[375px] rounded-xl bg-white px-6 py-10 text-center shadow-sm">
//         <h1 className="mb-6 text-xl font-bold text-primary">決済ページ</h1>

//         <p className="mb-8 text-sm text-text-base">※ 現在準備中です</p>

//         {/* 前のページに戻るボタン */}
//         <Button className="w-full rounded-xl bg-primary" onClick={() => router.back()}>
//           前のページに戻る
//         </Button>
//       </div>
//     </div>
//   );
// }
"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Button from "@/app/components/Button";
import AuthGuard from "@/app/components/AuthGuard";
import { useEffect, useState } from "react";
import { useToast } from "@/app/hooks/useToast";

export default function PremiumPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  // トースト表示フラグ
  const [toastShown, setToastShown] = useState(false);

  // 決済結果のトースト
  useEffect(() => {
    if (toastShown) return; // 一度表示したら再表示しない

    const success = searchParams.get("success") === "true";
    const cancel = searchParams.get("cancel") === "true";

    if (success) {
      showToast("支払いが完了しました 🎉");
      setToastShown(true);
      // URL からクエリを消す
      router.replace(pathname);
    } else if (cancel) {
      showToast("支払いがキャンセルされました");
      setToastShown(true);
      router.replace(pathname);
    }
  }, [searchParams, pathname, router, showToast, toastShown]);

  // 決済開始
  const handleCheckout = async () => {
    try {
      const res = await fetch("http://localhost:8000/create-checkout-session", {
        method: "POST",
      });
      if (!res.ok) {
        throw new Error("checkout session 作成に失敗しました");
      }
      const data = await res.json();
      // 別タブで開くと SPA のページが消えないのでトーストも見える
      window.open(data.url, "_blank");
    } catch (error) {
      showToast("決済処理の開始に失敗しました");
      console.error(error);
    }
  };

  return (
    <AuthGuard>
      <div
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/bg-premium.jpg')" }}
      >
        <div className="absolute inset-0 bg-white/10" />
        <div className="relative z-10">
          <div className="w-full bg-white shadow-sm">
            <div className="relative mx-auto flex max-w-[375px] items-center px-4 py-5">
              <button
                onClick={() => router.back()}
                className="absolute left-6 text-xl font-bold text-text-base"
              >
                &lt;
              </button>
              <h1 className="mx-auto text-lg font-bold text-text-base">プレミアム会員登録</h1>
            </div>
          </div>
          <main className="px-4">
            <div className="mx-auto mt-6 rounded-xl bg-white/95 px-6 py-8 shadow-md animate-fade-in">
              <p className="text-sm font-bold text-text-base">
                プレミアム会員になるとさらに細かいフィルタの設定が可能になります！
              </p>
              <div className="mt-4 text-sm text-text-base leading-relaxed">
                <p>・特定品目以外のアレルギー項目</p>
                <p>・制限メニューを増やす</p>
                <p>・避けたい添加物を増やす</p>
                <p>・今後追加される新機能への先行アクセス</p>
              </div>
              <p className="mt-4 text-sm text-text-base">
                もっと希望にアジャストしたフィルタを設定して、 食品のリサーチをしたい方へ！
              </p>
              <p className="mt-6 text-lg font-bold text-text-base">月額：￥550（税込）</p>
              <div className="mt-6">
                <Button
                  onClick={handleCheckout}
                  className="w-full px-6 py-3 rounded-xl bg-primary text-white"
                >
                  会員登録する
                </Button>
              </div>
              <div className="mt-4 text-xs text-text-base leading-relaxed">
                <p>※ プレミアム会員は月額制のサブスクリプションです</p>
                <p>※ お支払いは毎月自動更新されます</p>
                <p>※ いつでも解約可能です</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
