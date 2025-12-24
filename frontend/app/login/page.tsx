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
      <main className="mx-auto max-w-[375px] px-4 py-6">
        <h1>ログインページ</h1>

        <div className="flex flex-col gap-4">
          <input type="email" placeholder="email" />
          <input type="password" placeholder="password" />

          <button
            onClick={handleLogin}
            className="
        rounded-md bg-accent
        px-4 py-2
        text-sm font-semibold text-white
        "
          >
            ログイン
          </button>
        </div>
      </main>
    </div>
  );
}
