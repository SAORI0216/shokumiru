import { FilterData } from "@/app/lib/types/filter";
import { FILTER_MAPPING } from "@/app/lib/filterMapping";

type BackendFilterPayload = {
  [key: string]: boolean;
};

/**
 * フロントのFilterDataを
 * バックエンド保存用のbooleanマップに変換する
 */
export function convertFilterToBackend(filter: FilterData): BackendFilterPayload {
  const result: BackendFilterPayload = {};

  (Object.keys(FILTER_MAPPING) as Array<keyof typeof FILTER_MAPPING>).forEach((category) => {
    const mapping = FILTER_MAPPING[category];
    const selectedValues = filter[category];

    Object.entries(mapping).forEach(([label, column]) => {
      if (category === "uncheckedAdditives") {
        /**
         * 添加物は
         * ・デフォルト：true（避ける）
         * ・チェックを外したらfalse
         *
         * uncheckedAdditivesに含まれていなければtrue
         */
        result[column] = !selectedValues.includes(label);
      } else {
        /**
         * それ以外（アレルギー・栄養・制限）
         * ・選択されたものがtrue
         */
        result[column] = selectedValues.includes(label);
      }
    });
  });

  return result;
}
