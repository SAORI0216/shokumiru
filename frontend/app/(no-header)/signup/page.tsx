"use client";

import { useRouter } from "next/navigation";
import Button from "@/app/components/Button";

export default function LoginPage() {
  const router = useRouter();

  const handleSignup = () => {
    router.push("/categories");
  };

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center">
      <main className="mx-auto max-w-[375px] px-4 py-6 text-center">
        <h1 className="text-xl font-semibold text-text-base mb-6">アカウント新規登録</h1>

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

            <Button onClick={handleSignup} className="mt-4">
              新規登録
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

// "use client";

// import { useRouter } from "next/navigation";
// import Button from "@/app/components/Button";

// export default function SignupPage() {
//   const router = useRouter();

//   const handleSignup = () => {
//     router.push("/categories");
//   };

//   return (
//     <div className="min-h-screen bg-bg-base flex items-center justify-center">
//       <main className="px-4 py-6 text-center">
//         <div className="bg-white rounded-lg p-6 shadow-md w-[345px] mx-auto animate-fade-in">
//           <h1 className="text-xl font-semibold text-text-base mb-6">アカウント新規登録</h1>

//           <div className="flex flex-col gap-4">
//             <input
//               type="email"
//               placeholder="メールアドレス"
//               className="
//                 w-full
//                 rounded-md
//                 border
//                 border-text-base/40
//                 bg-white
//                 px-3
//                 py-2
//                 text-sm
//                 focus:outline-none
//                 focus:ring-0
//                 focus:border-text-base/40
//               "
//             />

//             <input
//               type="password"
//               placeholder="パスワード"
//               className="
//                 w-full
//                 rounded-md
//                 border
//                 border-text-base/40
//                 bg-white
//                 px-3
//                 py-2
//                 text-sm
//                 focus:outline-none
//                 focus:ring-0
//                 focus:border-text-base/40
//               "
//             />

//             <Button
//               onClick={handleSignup}
//               className="
//                 mt-4
//                 w-full
//                 bg-accent
//                 text-white
//                 px-6
//                 py-3
//                 rounded-xl
//               "
//             >
//               新規登録
//             </Button>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }
