"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProductSearchForm from "@/app/components/ProductSearchForm";
import Button from "@/app/components/Button";
import Toast from "@/app/components/Toast";
import { useToast } from "@/app/hooks/useToast";

import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/app/lib/firebase";
import Image from "next/image";

export default function RegisterProductPage() {
  const router = useRouter();
  const { visible, message, showToast } = useToast();

  // ===== form =====
  const [productName, setProductName] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [ingredients, setIngredients] = useState("");
  const [nutritionText, setNutritionText] = useState("");

  // ===== preview =====
  const [frontImage, setFrontImage] = useState<string | null>(null);
  const [backImage, setBackImage] = useState<string | null>(null);

  // ===== image URL (DB保存用) =====
  const [frontImageUrl, setFrontImageUrl] = useState<string | null>(null);
  const [backImageUrl, setBackImageUrl] = useState<string | null>(null);

  // ===== loading =====
  const [ocrLoadingCount, setOcrLoadingCount] = useState(0);
  const [submitLoading, setSubmitLoading] = useState(false);

  // ===== Firebase upload =====
  async function uploadImage(file: File, path: string): Promise<string> {
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  }

  // ===== 表面OCR =====
  async function handleFrontImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setFrontImage(URL.createObjectURL(file));

    setOcrLoadingCount((c) => c + 1);
    try {
      const url = await uploadImage(file, `products/front/${crypto.randomUUID()}`);
      setFrontImageUrl(url);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/ai/ocr/product-name`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image_url: url }),
      });

      if (!res.ok) throw new Error();
      const data = await res.json();
      setProductName(data.product_name ?? "");
    } catch {
      showToast("表面画像の解析に失敗しました");
    } finally {
      setOcrLoadingCount((c) => c - 1);
    }
  }

  // ===== 裏面OCR =====
  async function handleBackImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setBackImage(URL.createObjectURL(file));

    setOcrLoadingCount((c) => c + 1);

    try {
      const url = await uploadImage(file, `products/back/${crypto.randomUUID()}`);
      setBackImageUrl(url);

      const ingredientsRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/ai/ocr/ingredients`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image_url: url }),
        }
      );
      const ingredientsData = await ingredientsRes.json();
      setIngredients(ingredientsData.ingredients_text ?? "");

      // 栄養成分OCR
      const nutritionRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/ai/ocr/nutrition`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image_url: url }),
      });
      const nutritionData = await nutritionRes.json();
      setNutritionText(nutritionData.nutrition_text ?? "");

      // カテゴリ分類
      const nameForClassify = productName?.trim() || "不明";
      const categoryRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/ai/category/classify`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            product_name: nameForClassify,
          }),
        }
      );

      if (!categoryRes.ok) {
        setCategoryId(7);
      } else {
        const categoryData = await categoryRes.json();
        setCategoryId(categoryData.category_id ?? 7);
      }
    } catch (e) {
      console.error("OCR flow error:", e);
      showToast("裏面画像の解析に失敗しました");
      setCategoryId(7); // 保険
    } finally {
      setOcrLoadingCount((c) => c - 1);
    }
  }

  // ===== 登録 =====
  async function handleSubmit() {
    if (!frontImageUrl || !backImageUrl || !categoryId) {
      showToast("未入力の項目があります");
      return;
    }

    try {
      setSubmitLoading(true);

      // ★ Firebase ID Token を取得
      const auth = (await import("firebase/auth")).getAuth();
      const user = auth.currentUser;
      if (!user) throw new Error("not logged in");

      const idToken = await user.getIdToken();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          product_name: productName || undefined,
          category_id: categoryId,
          images: {
            front: frontImageUrl,
            back: backImageUrl,
          },
          ingredients_text: ingredients,
          nutrition_text: nutritionText || null,
        }),
      });

      if (!res.ok) throw new Error();
      const { id } = await res.json();

      router.push(`/my-products?new=${id}`);
    } catch {
      showToast("登録に失敗しました");
    } finally {
      setSubmitLoading(false);
    }
  }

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

            return (
              <label key={side} className="group flex cursor-pointer flex-col items-center gap-2">
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={isFront ? handleFrontImageSelect : handleBackImageSelect}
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
                    <img
                      src={img}
                      alt={isFront ? "パッケージおもて" : "パッケージうら"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-sm text-text-base/80">
                      <span className="text-xl transition-transform duration-200 group-hover:scale-110">
                        📷
                      </span>
                      <span className="mt-1">撮影する</span>
                    </div>
                  )}
                </div>
                <span className="text-center text-sm font-semibold text-text-base leading-tight">
                  {isFront ? (
                    <>
                      パッケージおもて
                      <br />
                      <span className="text-xs font-normal text-text-base/70">（商品名）</span>
                    </>
                  ) : (
                    <>
                      パッケージうら
                      <br />
                      <span className="text-xs font-normal text-text-base/70">（原材料）</span>
                    </>
                  )}
                </span>
              </label>
            );
          })}
        </div>
        {/* 解析中表示 */}
        {ocrLoadingCount > 0 && (
          <p className="mt-3 text-center text-sm font-bold text-[#FF0505]/60 animate-pulse">
            解析中です…（5〜10秒ほどかかります）
          </p>
        )}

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

          <div className="relative mt-1">
            <select
              value={categoryId ?? ""}
              onChange={(e) => setCategoryId(Number(e.target.value))}
              className={`
        w-full
        appearance-none
        rounded-md
        border
        border-text-base
        bg-white
        px-3
        py-2
        pr-10
        text-sm
        text-text-base
        cursor-pointer
        focus:outline-none
        focus:ring-0
        focus:border-text-base
        ${categoryId ? "text-text-base" : "text-text-base/40"}
  `}
            >
              <option value="" disabled>
                撮影後に自動入力されます
              </option>
              <option value={1}>お惣菜（レトルト・缶詰等）</option>
              <option value={2}>調味料・オイル</option>
              <option value={3}>スイーツ・お菓子</option>
              <option value={4}>飲料</option>
              <option value={5}>パン・シリアル・穀物</option>
              {/* <option value={6}>冷凍食品</option> */}
              <option value={7}>その他</option>
            </select>

            {/* ▼ カスタム下向きアイコン */}
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <Image
                src="/images/category_polygon2.png"
                alt="category dropdown"
                width={14}
                height={8}
                className="opacity-80"
              />
            </div>
          </div>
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
            disabled={ocrLoadingCount > 0 || submitLoading}
          >
            {submitLoading ? "処理中..." : "登録する"}
          </Button>
        </div>
      </main>

      <Toast visible={visible} message={message} />
    </div>
  );
}
