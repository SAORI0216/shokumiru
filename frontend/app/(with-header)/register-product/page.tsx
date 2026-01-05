// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Header from "../components/Header";
// import FilterPopup from "../components/FilterPopup";
// import ProductSearchForm from "../components/ProductSearchForm";
// import Button from "../components/Button";
// import Toast from "../components/Toast";
// import { useToast } from "../hooks/useToast";

// export default function RegisterProductPage() {
//   const router = useRouter();
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [ocrLoading, setOcrLoading] = useState(false);
//   const [submitLoading, setSubmitLoading] = useState(false);

//   // ===== フォーム state =====
//   const [productName, setProductName] = useState("");
//   const [category, setCategory] = useState("");
//   const [ingredients, setIngredients] = useState("");

//   // ===== 画像プレビュー =====
//   const [frontImage, setFrontImage] = useState<string | null>(null);
//   const [backImage, setBackImage] = useState<string | null>(null);

//   // ===== Toast =====
//   const { visible, message, showToast } = useToast();

//   // ===== OCR専用APIを呼ぶ =====
//   const runOcr = async (file: File) => {
//     console.log("OCR URL", `${process.env.NEXT_PUBLIC_API_BASE_URL}/ai/ocr`);

//     const formData = new FormData();
//     formData.append("image", file);

//     const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/ai/ocr`, {
//       method: "POST",
//       body: formData,
//     });

//     if (!res.ok) {
//       throw new Error("OCR failed");
//     }

//     return res.json();
//   };

//   const handleImageChange = async (
//     e: React.ChangeEvent<HTMLInputElement>,
//     type: "front" | "back"
//   ) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const previewUrl = URL.createObjectURL(file);
//     if (type === "front") setFrontImage(previewUrl);
//     else setBackImage(previewUrl);

//     try {
//       setOcrLoading(true);
//       const ocrResult = await runOcr(file);

//       setProductName(ocrResult.name ?? "");
//       setCategory(ocrResult.category ?? "");
//       setIngredients(ocrResult.ingredients_text ?? "");
//     } catch (err) {
//       console.error(err);
//       showToast("画像の解析に失敗しました");
//     } finally {
//       setOcrLoading(false);
//     }
//   };

//   // ===== 登録処理 =====
//   const handleSubmit = async () => {
//     console.log("submit start");
//     try {
//       setSubmitLoading(true);
//       // Product 作成
//       const productRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           product_name: productName,
//           category_id: 1,
//         }),
//       });

//       if (!productRes.ok) {
//         console.log("productRes", productRes.status);
//         throw new Error("Product create failed");
//       }

//       const { id: productId } = await productRes.json();

//       // 原材料 + AI 解析
//       const ingredientRes = await fetch(
//         `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${productId}/ingredients`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             ingredients_text: ingredients,
//             nutrition_text: null,
//           }),
//         }
//       );

//       console.log("ingredientRes", ingredientRes.status);

//       if (!ingredientRes.ok) {
//         throw new Error("Ingredient analysis failed");
//       }

//       // 完了 → 一覧へ
//       router.push(`/my-products?new=${productId}`);
//     } catch (e) {
//       console.error(e);
//       showToast("登録に失敗しました");
//     } finally {
//       setSubmitLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-bg-base">
//       <Header onFilterClick={() => setIsFilterOpen(true)} />

//       <main className="mx-auto max-w-[375px] px-4 py-6">
//         <ProductSearchForm />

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
//             onClick={handleSubmit}
//             disabled={ocrLoading || submitLoading}
//           >
//             {submitLoading ? "処理中..." : "登録する"}
//           </Button>
//         </div>
//       </main>

//       <Toast visible={visible} message={message} />
//       <FilterPopup isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProductSearchForm from "@/app/components/ProductSearchForm";
import Button from "@/app/components/Button";
import Toast from "@/app/components/Toast";
import { useToast } from "@/app/hooks/useToast";

export default function RegisterProductPage() {
  const router = useRouter();

  // ===== フォーム state =====
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState("");

  // ===== 画像プレビュー =====
  const [frontImage, setFrontImage] = useState<string | null>(null);
  const [backImage, setBackImage] = useState<string | null>(null);

  // ===== Loading =====
  const [ocrLoading, setOcrLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  // ===== Toast =====
  const { visible, message, showToast } = useToast();

  // ===== OCR API =====
  const runOcr = async (file: File) => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/ai/ocr`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("OCR failed");
    return res.json();
  };

  const handleImageChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "front" | "back"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    if (type === "front") setFrontImage(previewUrl);
    else setBackImage(previewUrl);

    try {
      setOcrLoading(true);
      const ocrResult = await runOcr(file);

      setProductName(ocrResult.name ?? "");
      setCategory(ocrResult.category ?? "");
      setIngredients(ocrResult.ingredients_text ?? "");
    } catch (err) {
      console.error(err);
      showToast("画像の解析に失敗しました");
    } finally {
      setOcrLoading(false);
    }
  };

  // ===== 登録処理 =====
  const handleSubmit = async () => {
    try {
      setSubmitLoading(true);

      // Product 作成
      const productRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_name: productName, category_id: 1 }),
      });

      if (!productRes.ok) throw new Error("Product create failed");
      const { id: productId } = await productRes.json();

      // 原材料 + AI解析
      const ingredientRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${productId}/ingredients`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ingredients_text: ingredients, nutrition_text: null }),
        }
      );

      if (!ingredientRes.ok) throw new Error("Ingredient analysis failed");

      // 完了 → 一覧へ
      router.push(`/my-products?new=${productId}`);
    } catch (e) {
      console.error(e);
      showToast("登録に失敗しました");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-base">
      <main className="px-4 py-6 mx-auto max-w-[375px]">
        <ProductSearchForm />

        <p className="mt-6 text-center text-sm font-bold text-[#FF0505] leading-relaxed">
          ⚠️重複登録を避けるため、同じ商品がすでに
          <br />
          登録されていないかご確認をお願いします。
        </p>

        <h2 className="mt-6 text-center text-lg font-bold text-accent">商品登録</h2>

        {/* 撮影エリア */}
        <div className="mt-4 flex justify-center gap-4">
          {["front", "back"].map((side) => {
            const isFront = side === "front";
            const img = isFront ? frontImage : backImage;
            const label = isFront ? "パッケージおもて" : "パッケージうら";

            return (
              <label key={side} className="group flex cursor-pointer flex-col items-center gap-2">
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handleImageChange(e, side as "front" | "back")}
                />
                <div
                  className="
                    flex h-[160px] w-[160px] items-center justify-center
                    rounded-lg bg-placeholder shadow-md overflow-hidden
                    transition-all duration-200 ease-out
                    hover:-translate-y-1 hover:shadow-lg hover:bg-placeholder/90
                    active:translate-y-0 active:shadow-md
                  "
                >
                  {img ? (
                    <img src={img} alt={label} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center text-sm text-text-base/80">
                      <span className="text-xl transition-transform duration-200 group-hover:scale-110">
                        📷
                      </span>
                      <span className="mt-1">撮影する</span>
                    </div>
                  )}
                </div>
                <span className="text-sm font-semibold text-text-base">{label}</span>
              </label>
            );
          })}
        </div>

        {/* 商品名 */}
        <div className="mt-6">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-text-base">商品名</span>
            <span className="text-sm font-normal text-text-base/80">
              （入力が違う場合は訂正してください）
            </span>
          </div>
          <input
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="撮影後に自動入力されます"
            className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm text-text-base/70 focus:outline-none focus:ring-0 focus:border-text-base"
          />
        </div>

        {/* カテゴリ */}
        <div className="mt-4">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-text-base">カテゴリ</span>
            <span className="text-sm font-normal text-text-base/80">
              （入力が違う場合は訂正してください）
            </span>
          </div>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="撮影後に自動入力されます"
            className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm text-text-base/70 focus:outline-none focus:ring-0 focus:border-text-base"
          />
        </div>

        {/* 原材料名 */}
        <div className="mt-4">
          <span className="text-base font-semibold text-text-base">原材料名</span>
          <textarea
            rows={4}
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="撮影後に自動入力されます"
            className="mt-1 w-full rounded-md border border-text-base bg-white px-3 py-2 text-sm text-text-base/70 focus:outline-none focus:ring-0 focus:border-text-base"
          />
        </div>

        {/* 登録ボタン */}
        <div className="mt-6 flex justify-center">
          <Button
            className="w-[140px] bg-primary text-white px-4 py-3 text-base rounded-xl"
            onClick={handleSubmit}
            disabled={ocrLoading || submitLoading}
          >
            {submitLoading ? "処理中..." : "登録する"}
          </Button>
        </div>
      </main>

      <Toast visible={visible} message={message} />
    </div>
  );
}
