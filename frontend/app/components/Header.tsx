"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { getAuth, signOut } from "firebase/auth";

export default function Header() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("ログアウト失敗:", error);
    }
  };

  return (
    <header
      className="
        relative
        z-10
        w-full
        bg-white
        pt-[2px]
        border-b-2
        border-primary
        shadow-[0_4px_6px_-4px_rgba(0,0,0,0.18)]
      "
    >
      <div className="mx-auto flex max-w-[375px] items-start justify-between px-4 py-3">
        {/* ロゴ */}
        <button
          onClick={() => router.push("/categories")}
          className="flex items-center transition-opacity hover:opacity-80"
          aria-label="トップへ戻る"
        >
          <Image
            src="/images/logo-header2.png"
            alt="しょくみる ロゴ"
            width={170}
            height={48}
            priority
          />
        </button>

        {/* ログアウト */}
        <div className="flex flex-col items-end pt-[2px] group">
          <button
            onClick={handleLogout}
            className="
              text-sm
              font-bold
              text-text-base
              leading-none
              transition
              group-hover:opacity-60
            "
          >
            ログアウト
          </button>

          {/* 下線（点線・文字色） */}
          <div
            className="
              mt-[2px]
              w-full
              border-t
              border-dashed
              border-text-base
              transition
              group-hover:opacity-60
            "
          />
        </div>
      </div>
    </header>
  );
}
