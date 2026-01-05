"use client";

import { useRouter } from "next/navigation";
import Button from "../components/Button";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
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
              className="w-full rounded-md border border-text-base/40 px-3 py-2 text-sm"
            />

            <input
              type="password"
              placeholder="パスワード"
              className="w-full rounded-md border border-text-base/40 px-3 py-2 text-sm"
            />

            <Button onClick={handleLogin} className="mt-4">
              ログイン
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
