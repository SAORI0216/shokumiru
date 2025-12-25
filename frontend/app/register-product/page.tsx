// "use client";

// import { useState } from "react";
// import Header from "../components/Header";
// import FilterPopup from "../components/FilterPopup";
// import ProductSearchForm from "../components/ProductSearchForm";

// export default function RegisterProductPage() {
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [productName, setProductName] = useState("");
//   const [category, setCategory] = useState("");
//   const [ingredients, setIngredients] = useState("");

//   return (
//     <div className="min-h-screen bg-bg-base">
//       <Header onFilterClick={() => setIsFilterOpen(true)} />

//       <main className="mx-auto max-w-[375px] px-4 py-6">
//         {/* 検索フォーム */}
//         <ProductSearchForm />

//         {/* ===== 注意文 ===== */}
//         <p className="mt-6 text-center text-sm font-bold text-[#FF0505] leading-relaxed">
//           ⚠️重複登録を避けるため、同じ商品がすでに
//           <br />
//           登録されていないかご確認をお願いします。
//         </p>

//         {/* ===== 見出し ===== */}
//         <h2 className="mt-6 text-center text-lg font-bold text-accent">商品登録</h2>

//         {/* ===== 撮影エリア ===== */}
//         <div className="mt-4 flex justify-center gap-4">
//           {["パッケージおもて", "パッケージうら"].map((label, i) => (
//             <div key={i} className="flex flex-col items-center gap-2">
//               <div className="flex h-[142px] w-[142px] items-center justify-center bg-placeholder text-center text-sm text-text-base">
//                 📷
//                 <br />
//                 撮影する
//               </div>
//               <span className="text-sm font-semibold text-text-base">{label}</span>
//             </div>
//           ))}
//         </div>

//         <div className="mt-2 flex justify-center">
//           <p className="text-xs text-text-base leading-relaxed text-left">
//             ・原材料、栄養成分の文字がはっきりわかるように
//             <br />
//             撮影して下さい
//           </p>
//         </div>

//         {/* ===== 商品名 ===== */}
//         <div className="mt-6">
//           <div className="flex items-center gap-2">
//             <span className="text-sm font-semibold text-text-base">商品名</span>
//             <span className="text-xs text-text-base">(入力が違う場合は訂正してください)</span>
//           </div>

//           <input
//             type="text"
//             value={productName}
//             onChange={(e) => setProductName(e.target.value)}
//             placeholder="（画像から自動入力されます）"
//             className="
//                 mt-1 w-full rounded-md
//                 border border-text-base
//                 bg-white px-3 py-2
//                 text-sm text-text-base
//                 placeholder:text-text-base/40
//                 focus:outline-none
//                 focus:ring-2 focus:ring-primary/30
//                 "
//           />
//         </div>

//         {/* ===== カテゴリ ===== */}
//         <div className="mt-4">
//           <div className="flex items-center gap-2">
//             <span className="text-sm font-semibold text-text-base">カテゴリ</span>
//             <span className="text-xs text-text-base">(入力が違う場合は訂正してください)</span>
//           </div>

//           <input
//             type="text"
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             placeholder="（画像から自動入力されます）"
//             className="
//                 mt-1 w-full rounded-md
//                 border border-text-base
//                 bg-white px-3 py-2
//                 text-sm text-text-base
//                 placeholder:text-text-base/40
//                 focus:outline-none
//                 focus:ring-2 focus:ring-primary/30
//                 "
//           />
//         </div>

//         {/* ===== 原材料名 ===== */}
//         <div className="mt-4">
//           <span className="text-sm font-semibold text-text-base">原材料名</span>
//           <textarea
//             rows={4}
//             value={ingredients}
//             onChange={(e) => setIngredients(e.target.value)}
//             placeholder="（画像から自動入力されます）"
//             className="
//               mt-1 w-full rounded-md
//               border border-text-base
//               bg-white px-3 py-2
//               text-sm text-text-base/70
//               focus:outline-none
//               focus:ring-2 focus:ring-primary/30
//             "
//           />
//         </div>

//         {/* ===== 登録ボタン ===== */}
//         <div className="mt-6 flex justify-center">
//           <button className="rounded-lg bg-primary px-9 py-3 text-base font-bold text-white">
//             登録する
//           </button>
//         </div>
//       </main>

//       {/* フィルタ */}
//       <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
//     </div>
//   );
// }

"use client";

import { useState, useRef } from "react";
import Header from "../components/Header";
import FilterPopup from "../components/FilterPopup";
import ProductSearchForm from "../components/ProductSearchForm";

export default function RegisterProductPage() {
  /* =====================
     フィルタ
  ===================== */
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  /* =====================
     OCR想定の入力 state
  ===================== */
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState("");

  /* =====================
     画像選択用
  ===================== */
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log("選択された画像:", file);

    // 🔽 仮：OCR結果が入ってきた想定
    setProductName("サンプル商品名");
    setCategory("スイーツ・お菓子");
    setIngredients("砂糖、小麦粉、卵、バター");
  };

  return (
    <div className="min-h-screen bg-bg-base">
      <Header onFilterClick={() => setIsFilterOpen(true)} />

      <main className="mx-auto max-w-[375px] px-4 py-6">
        {/* ===== 検索フォーム ===== */}
        <ProductSearchForm />

        {/* ===== 注意文 ===== */}
        <p className="mt-6 text-center text-sm font-bold text-[#FF0505] leading-relaxed">
          ⚠️重複登録を避けるため、同じ商品がすでに
          <br />
          登録されていないかご確認をお願いします。
        </p>

        {/* ===== 見出し ===== */}
        <h2 className="mt-6 text-center text-lg font-bold text-accent">商品登録</h2>

        {/* ===== 撮影エリア ===== */}
        <div className="mt-4 flex justify-center gap-4">
          {["パッケージおもて", "パッケージうら"].map((label, i) => (
            <button
              key={i}
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex h-[142px] w-[142px] items-center justify-center bg-placeholder text-center text-sm text-text-base">
                📷
                <br />
                撮影する
              </div>
              <span className="text-sm font-semibold text-text-base">{label}</span>
            </button>
          ))}
        </div>

        {/* ===== 撮影注意文（中央・左寄せ改行） ===== */}
        <div className="mt-2 flex justify-center">
          <p className="text-xs text-text-base leading-relaxed text-left">
            ・原材料、栄養成分の文字がはっきりわかるように
            <br />
            撮影して下さい
          </p>
        </div>

        {/* ===== 商品名 ===== */}
        <div className="mt-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text-base">商品名</span>
            <span className="text-xs text-text-base">(入力が違う場合は訂正してください)</span>
          </div>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="（画像から自動入力されます）"
            className="
              mt-1 w-full rounded-md
              border border-text-base
              bg-white px-3 py-2
              text-sm text-text-base
              placeholder:text-text-base/40
              focus:outline-none
              focus:ring-2 focus:ring-primary/30
            "
          />
        </div>

        {/* ===== カテゴリ ===== */}
        <div className="mt-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text-base">カテゴリ</span>
            <span className="text-xs text-text-base">(入力が違う場合は訂正してください)</span>
          </div>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="（画像から自動入力されます）"
            className="
              mt-1 w-full rounded-md
              border border-text-base
              bg-white px-3 py-2
              text-sm text-text-base
              placeholder:text-text-base/40
              focus:outline-none
              focus:ring-2 focus:ring-primary/30
            "
          />
        </div>

        {/* ===== 原材料名 ===== */}
        <div className="mt-4">
          <span className="text-sm font-semibold text-text-base">原材料名</span>
          <textarea
            rows={4}
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="（画像から自動入力されます）"
            className="
              mt-1 w-full rounded-md
              border border-text-base
              bg-white px-3 py-2
              text-sm text-text-base
              placeholder:text-text-base/40
              focus:outline-none
              focus:ring-2 focus:ring-primary/30
            "
          />
        </div>

        {/* ===== 登録ボタン ===== */}
        <div className="mt-6 flex justify-center">
          <button className="rounded-lg bg-primary px-9 py-3 text-base font-bold text-white">
            登録する
          </button>
        </div>

        {/* ===== hidden file input ===== */}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          ref={fileInputRef}
          onChange={handleImageSelect}
          className="hidden"
        />
      </main>

      {/* ===== フィルタ ===== */}
      <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
    </div>
  );
}
