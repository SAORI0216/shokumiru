"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/app/components/Button";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [logoMounted, setLogoMounted] = useState(false);
  const [buttonMounted, setButtonMounted] = useState(false);
  const [signupMounted, setSignupMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const logoTimer = setTimeout(() => {
      setLogoMounted(true);
    }, 200);

    const buttonTimer = setTimeout(() => {
      setButtonMounted(true);
    }, 350);

    const signupTimer = setTimeout(() => {
      setSignupMounted(true);
    }, 450);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(buttonTimer);
      clearTimeout(signupTimer);
    };
  }, []);

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-bg-base
        bg-cover
        bg-center
        bg-no-repeat
      "
      style={{
        backgroundImage: "url('/images/bg-top.jpg')",
      }}
    >
      {/* ===== 白いカード ===== */}
      <div
        className={`
          w-full
          max-w-[320px]
          mx-4
          rounded-2xl
          bg-white/90
          px-6
          py-10
          shadow-lg
          text-center

          transition-all
          duration-500
          ease-out

          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
        `}
      >
        {/* ===== ロゴ ===== */}
        <div
          className={`
            mb-8
            flex
            justify-center

            transition-all
            duration-700
            ease-out

            ${logoMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
          `}
        >
          <Image
            src="/images/logo-top.png"
            alt="しょくみる ロゴ"
            width={300}
            height={300}
            priority
          />
        </div>

        {/* ===== ログイン・登録 ===== */}
        <div className="flex flex-col gap-4 items-center">
          <Link href="/login" className="w-full flex justify-center">
            <div
              className={`
                transition-all
                duration-500
                ease-out

                ${buttonMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
              `}
            >
              <Button
                className="
                  bg-accent
                  px-12
                  py-4
                  text-base
                  font-bold
                  text-white
                "
              >
                ログイン
              </Button>
            </div>
          </Link>

          <div
            className={`
            transition-all
            duration-500
            ease-out

            ${signupMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}
          `}
          >
            <p className="text-xs text-gray-500 mt-2 text-center">はじめての方はこちら</p>

            <Link
              href="/signup"
              className="
              text-base
              font-semibold
              text-accent
              underline
              underline-offset-4

              transition-colors
              duration-200
              hover:text-accent/60
            "
            >
              アカウント新規登録
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
