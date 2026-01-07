"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/app/components/Button";
import { auth } from "@/app/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useUser } from "@/app/features/auth/useUser";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { user, loading } = useUser();

  //⭐ログイン済み制御
  // useEffect(() => {
  //   if (!loading && user) {
  //     router.push("/categories");
  //   }
  // }, [user, loading, router]);

  // if (loading) {
  //   return <p>Loading...</p>;
  // }

  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await userCredential.user.getIdToken();
      console.log("Firebase ID Token:", idToken);
      console.log("login success:", userCredential.user);
      router.push("/categories");
    } catch (err: any) {
      console.error(err);
      setError("ログインに失敗しました");
    }
  };

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center">
      <main className="px-4 py-6 text-center">
        <div className="bg-white rounded-lg p-6 shadow-md w-[345px] mx-auto animate-fade-in">
          <h1 className="text-xl font-semibold text-text-base mb-6">ログイン</h1>

          <div className="flex flex-col gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="メールアドレス"
              className="
                 w-full
                 rounded-md
                 border
                 border-text-base/40
                 bg-white
                 px-3
                 py-2
                 text-sm
                 focus:outline-none
                 focus:ring-0
                 focus:border-text-base/40
              "
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワード"
              className="
                 w-full
                 rounded-md
                 border
                 border-text-base/40
                 bg-white
                 px-3
                 py-2
                 text-sm
                 focus:outline-none
                 focus:ring-0
                 focus:border-text-base/40
               "
            />
            <Button
              onClick={handleLogin}
              className="
                 mt-4
                 w-full
                 bg-accent
                 text-white
                 px-6
                 py-3
                 rounded-xl
               "
            >
              ログイン
            </Button>
            {error && <p>{error}</p>}
          </div>
        </div>
      </main>
    </div>
  );
}
