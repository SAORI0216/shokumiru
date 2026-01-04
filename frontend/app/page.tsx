// "use client";

// import Link from "next/link";

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-bg-base flex items-center justify-center">
//       <main className="mx-auto max-w-[375px] px-4 py-6 text-center">
//         <h1 className="text-lg font-semibold text-primary">成分かんたん比較アプリ</h1>
//         <h2 className="mt-2 text-3xl font-bold text-primary text-center">しょくみる</h2>

//         <div className="mt-16 flex flex-col gap-4 items-center">
//           <Link
//             href="/login"
//             className="
//               rounded-md bg-accent
//               px-6 py-3
//               text-base font-semibold text-white
//               w-full text-center
//             "
//           >
//             ログイン
//           </Link>

//           <Link
//             href="#"
//             className="
//             text-sm font-semibold text-accent
//             transition-colors duration-200
//             hover:text-accent/60
//             "
//           >
//             アカウント新規登録 &gt;
//           </Link>
//         </div>
//       </main>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import Button from "./components/Button";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center">
      <main className="mx-auto max-w-[375px] px-4 py-6 text-center">
        <h1 className="text-lg font-semibold text-primary">成分かんたん比較アプリ</h1>
        <h2 className="mt-2 text-3xl font-bold text-primary">しょくみる</h2>

        <div className="mt-16 flex flex-col gap-4 items-center">
          <Link href="/login" className="w-full">
            <Button className="w-full">ログイン</Button>
          </Link>

          <Link
            href="/signup"
            className="
              text-sm font-semibold text-accent
              transition-colors duration-200
              hover:text-accent/60
            "
          >
            アカウント新規登録 &gt;
          </Link>
        </div>
      </main>
    </div>
  );
}
