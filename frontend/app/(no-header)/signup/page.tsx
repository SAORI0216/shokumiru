"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/app/lib/firebase";
import Button from "@/app/components/Button";
import { useUser } from "@/app/features/auth/useUser";

export default function SignupPage() {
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

  const handleSignup = async () => {
    if(password.length < 6){
      setError("パスワードは6文字以上で設定してください");
      return;
    }
    try{
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log("signup success:", userCredential.user);
      router.push("/categories");
    } catch (err: any) {
      console.error(err);

      if(err.code === "auth/email-already-in-use"){
        setError("このメールアドレスはすでに登録されています");
      } else if(err.code === "auth/invalid-email") {
        setError("メールアドレスの形式が正しくありません");
      } else if(err.code === "auth/weak-password") {
        setError("パスワードは6文字以上で設定してください");
      } else {
        setError("新規登録に失敗しました");
      }
    }
  };

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center">
      <main className="px-4 py-6 text-center">
        <div className="bg-white rounded-lg p-6 shadow-md w-[345px] mx-auto animate-fade-in">
          <h1 className="text-xl font-semibold text-text-base mb-6">アカウント新規登録</h1>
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
              placeholder="パスワード（６文字以上）"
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
            <p className="text-xs text-gray-500 text-left">
              ※パスワードは6文字以上で設定してください
            </p>
             <Button
              onClick={handleSignup}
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
              新規登録
            </Button>
                {error && <p className="text-red-500 text-sm">{error}</p>}
           </div>
         </div>
       </main>
     </div>
  );
}
