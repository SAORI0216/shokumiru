// app/features/filter/filterApi.ts
import { FilterData } from "@/app/lib/types/filter";
import { convertFilterToBackend } from "./useFilter";
import { apiFetch } from "@/app/lib/api";

/**
 * フィルタ一覧取得（GET）
 */
export async function fetchUserFilters() {
  return apiFetch("/filters");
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

  return apiFetch("/filters", {
    method: "POST",
    body: JSON.stringify({
      id,
      filter_name: filterName,
      filters: payload,
    }),
  });
}
