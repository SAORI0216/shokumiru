"use client";

import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    // TODO: Firebase認証をここに後で入れる
    router.push("/categories");
  };

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center">
      <main className="mx-auto max-w-[375px] px-4 py-6 text-center">
        <h1 className="text-xl font-semibold text-text-base mb-6">ログイン</h1>

        <div className="bg-white rounded-md p-6 shadow-sm w-[345px] mx-auto">
          <div className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="メールアドレス"
              className="
                w-full rounded-md
                border border-text-base/40
                bg-white
                px-3 py-2
                text-sm text-text-base
                placeholder:text-text-base placeholder:opacity-40
                transition-all duration-200
                focus:outline-none
                focus:border-text-base/70
              "
            />

            <input
              type="password"
              placeholder="パスワード"
              className="
                w-full rounded-md
                border border-text-base/40
                bg-white
                px-3 py-2
                text-sm text-text-base
                placeholder:text-text-base placeholder:opacity-40
                transition-all duration-200
                focus:outline-none
                focus:border-text-base/70
              "
            />

            <button
              onClick={handleLogin}
              className="
                mt-4
                rounded-md bg-accent
                px-6 py-3
                text-base font-semibold text-white
              "
            >
              ログイン
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
