import { FilterData } from "@/app/lib/types/filter";
import { convertFilterToBackend } from "./useFilter";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL!;

export async function saveUserFilter(filterName: string, filter: FilterData) {
  const payload = convertFilterToBackend(filter);

  const res = await fetch(`${BASE_URL}/filters`, {
    method: "POST", // ← Swaggerに合わせる
    headers: {
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}` ← 後で追加
    },
    body: JSON.stringify({
      filter_name: filterName,
      filters: payload,
    }),
  });

  if (!res.ok) {
    throw new Error("フィルタ保存に失敗しました");
  }

  return res.json();
}
