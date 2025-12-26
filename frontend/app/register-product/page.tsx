// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Header from "../components/Header";
// import FilterPopup from "../components/FilterPopup";
// import ProductSearchForm from "../components/ProductSearchForm";
// import Button from "../components/Button";

// export default function RegisterProductPage() {
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const router = useRouter();

//   // ===== フォーム state =====
//   const [productName, setProductName] = useState("");
//   const [category, setCategory] = useState("");
//   const [ingredients, setIngredients] = useState("");

//   // ===== 画像プレビュー =====
//   const [frontImage, setFrontImage] = useState<string | null>(null);
//   const [backImage, setBackImage] = useState<string | null>(null);

//   // ===== モック処理 =====
//   const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, type: "front" | "back") => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const previewUrl = URL.createObjectURL(file);

//     if (type === "front") {
//       setFrontImage(previewUrl);

//       setProductName("大地の恵み：完熟トマトと国産牛のスパイスカレー");
//       setCategory("加工食品（レトルト・缶詰など）");
//     }

//     if (type === "back") {
//       setBackImage(previewUrl);

//       setIngredients(
//         "トマト・ピューレーづけ（イタリア製造）、牛肉（国産）、たまねぎ、炒めたまねぎ、セロリ、にんじん、りんごピューレー、植物油脂（菜種油）、バター、おろししょうが、おろしにんにく、小麦粉、カレー粉、チキンエキス、食塩、粗糖、クミン、コリアンダー、ターメリック、赤唐辛子、（一部に乳成分・小麦・牛肉・鶏肉・りんごを含む）"
//       );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-bg-base">
//       <Header onFilterClick={() => setIsFilterOpen(true)} />

//       <main className="mx-auto max-w-[375px] px-4 py-6">
//         <ProductSearchForm />

//         {/* 注意文 */}
//         <p className="mt-6 text-center text-sm font-bold text-[#FF0505] leading-relaxed">
//           ⚠️重複登録を避けるため、同じ商品がすでに
//           <br />
//           登録されていないかご確認をお願いします。
//         </p>

//         <h2 className="mt-6 text-center text-lg font-bold text-accent">商品登録</h2>

//         {/* 撮影エリア */}
//         <div className="mt-4 flex justify-center gap-4">
//           {/* 表 */}
//           <label className="flex cursor-pointer flex-col items-center gap-2">
//             <input
//               type="file"
//               accept="image/*"
//               capture="environment"
//               className="hidden"
//               onChange={(e) => handleImageChange(e, "front")}
//             />

//             <div className="flex h-[160px] w-[160px] items-center justify-center rounded-lg bg-placeholder overflow-hidden">
//               {frontImage ? (
//                 <img src={frontImage} alt="表画像" className="h-full w-full object-cover" />
//               ) : (
//                 <div className="flex flex-col items-center text-sm text-text-base/80">
//                   <span className="text-xl">📷</span>
//                   <span className="mt-1">撮影する</span>
//                 </div>
//               )}
//             </div>

//             <span className="text-sm font-semibold text-text-base">パッケージおもて</span>
//           </label>

//           {/* 裏 */}
//           <label className="flex cursor-pointer flex-col items-center gap-2">
//             <input
//               type="file"
//               accept="image/*"
//               capture="environment"
//               className="hidden"
//               onChange={(e) => handleImageChange(e, "back")}
//             />

//             <div className="flex h-[160px] w-[160px] items-center justify-center rounded-lg bg-placeholder overflow-hidden">
//               {backImage ? (
//                 <img src={backImage} alt="裏画像" className="h-full w-full object-cover" />
//               ) : (
//                 <div className="flex flex-col items-center text-sm text-text-base/80">
//                   <span className="text-xl">📷</span>
//                   <span className="mt-1">撮影する</span>
//                 </div>
//               )}
//             </div>

//             <span className="text-sm font-semibold text-text-base">パッケージうら</span>
//           </label>
//         </div>

//         {/* 商品名 */}
//         <div className="mt-6">
//           <span className="text-sm font-semibold text-text-base">商品名</span>
//           <input
//             value={productName}
//             onChange={(e) => setProductName(e.target.value)}
//             className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm"
//           />
//         </div>

//         {/* カテゴリ */}
//         <div className="mt-4">
//           <span className="text-sm font-semibold text-text-base">カテゴリ</span>
//           <input
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm"
//           />
//         </div>

//         {/* 原材料 */}
//         <div className="mt-4">
//           <span className="text-sm font-semibold text-text-base">原材料名</span>
//           <textarea
//             rows={4}
//             value={ingredients}
//             onChange={(e) => setIngredients(e.target.value)}
//             className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm"
//           />
//         </div>

//         {/* 登録ボタン */}
//         <div className="mt-6 flex justify-center">
//           <Button
//             className="px-10 bg-primary"
//             onClick={() => router.push("/my-products?registered=1")}
//           >
//             登録する
//           </Button>
//         </div>
//       </main>

//       <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../components/Header";
import FilterPopup from "../components/FilterPopup";
import ProductSearchForm from "../components/ProductSearchForm";
import Button from "../components/Button";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";

export default function RegisterProductPage() {
  const router = useRouter();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // ===== フォーム state =====
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState("");

  // ===== 画像プレビュー =====
  const [frontImage, setFrontImage] = useState<string | null>(null);
  const [backImage, setBackImage] = useState<string | null>(null);

  // ===== Toast =====
  const { visible, message, showToast } = useToast();

  // ===== モック処理 =====
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, type: "front" | "back") => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    if (type === "front") {
      setFrontImage(previewUrl);
      setProductName("大地の恵み：完熟トマトと国産牛のスパイスカレー");
      setCategory("加工食品（レトルト・缶詰など）");
    }

    if (type === "back") {
      setBackImage(previewUrl);
      setIngredients(
        "トマト・ピューレーづけ（イタリア製造）、牛肉（国産）、たまねぎ、炒めたまねぎ、セロリ、にんじん、りんごピューレー、植物油脂（菜種油）、バター、おろししょうが、おろしにんにく、小麦粉、カレー粉、チキンエキス、食塩、粗糖、クミン、コリアンダー、ターメリック、赤唐辛子、（一部に乳成分・小麦・牛肉・鶏肉・りんごを含む）"
      );
    }
  };

  // ===== 登録処理（将来API化） =====
  const handleSubmit = async () => {
    try {
      // 将来ここを API に置き換える
      // await createProduct({ productName, category, ingredients });

      router.push("/my-products?registered=1");
    } catch {
      // 失敗時だけトーストを出すのはアリ
      showToast("登録に失敗しました");
    }
  };

  return (
    <div className="min-h-screen bg-bg-base">
      <Header onFilterClick={() => setIsFilterOpen(true)} />

      <main className="mx-auto max-w-[375px] px-4 py-6">
        <ProductSearchForm />

        <p className="mt-6 text-center text-sm font-bold text-[#FF0505] leading-relaxed">
          ⚠️重複登録を避けるため、同じ商品がすでに
          <br />
          登録されていないかご確認をお願いします。
        </p>

        <h2 className="mt-6 text-center text-lg font-bold text-accent">商品登録</h2>

        {/* 撮影エリア */}
        <div className="mt-4 flex justify-center gap-4">
          {/* 表 */}
          <label className="flex cursor-pointer flex-col items-center gap-2">
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => handleImageChange(e, "front")}
            />

            <div className="flex h-[160px] w-[160px] items-center justify-center rounded-lg bg-placeholder overflow-hidden">
              {frontImage ? (
                <img src={frontImage} alt="表画像" className="h-full w-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-sm text-text-base/80">
                  <span className="text-xl">📷</span>
                  <span className="mt-1">撮影する</span>
                </div>
              )}
            </div>

            <span className="text-sm font-semibold text-text-base">パッケージおもて</span>
          </label>

          {/* 裏 */}
          <label className="flex cursor-pointer flex-col items-center gap-2">
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => handleImageChange(e, "back")}
            />

            <div className="flex h-[160px] w-[160px] items-center justify-center rounded-lg bg-placeholder overflow-hidden">
              {backImage ? (
                <img src={backImage} alt="裏画像" className="h-full w-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-sm text-text-base/80">
                  <span className="text-xl">📷</span>
                  <span className="mt-1">撮影する</span>
                </div>
              )}
            </div>

            <span className="text-sm font-semibold text-text-base">パッケージうら</span>
          </label>
        </div>

        {/* 商品名 */}
        <div className="mt-6">
          <span className="text-sm font-semibold text-text-base">商品名</span>
          <input
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm"
          />
        </div>

        {/* カテゴリ */}
        <div className="mt-4">
          <span className="text-sm font-semibold text-text-base">カテゴリ</span>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm"
          />
        </div>

        {/* 原材料 */}
        <div className="mt-4">
          <span className="text-sm font-semibold text-text-base">原材料名</span>
          <textarea
            rows={4}
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm"
          />
        </div>

        {/* 登録ボタン */}
        <div className="mt-6 flex justify-center">
          <Button className="px-10 bg-primary" onClick={handleSubmit}>
            登録する
          </Button>
        </div>
      </main>

      {/* ✅ トースト */}
      <Toast visible={visible} message={message} />

      <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
    </div>
  );
}
