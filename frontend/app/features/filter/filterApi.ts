// app/features/filter/filterApi.ts
import { FilterData } from "@/app/lib/types/filter";
import { convertFilterToBackend } from "./useFilter";

/**
 * フィルタ一覧取得（GET）
 */
export async function fetchUserFilters() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/filters`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("フィルタ一覧の取得に失敗しました");
  }

  return res.json();
}

/**
 * フィルタ保存（UPSERT）
 */
type SaveUserFilterParams = {
  id?: number;
  filterName: string;
  filter: FilterData;
};

export async function saveUserFilter({ id, filterName, filter }: SaveUserFilterParams) {
  const payload = convertFilterToBackend(filter);

  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/filters`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id,
      filter_name: filterName,
      filters: payload,
    }),
  });

  if (!res.ok) {
    throw new Error("フィルタ保存に失敗しました");
  }

  return res.json();
}
