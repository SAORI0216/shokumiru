// "use client";

// type ProductSearchFormProps = {
//   onSearch?: (keyword: string) => void;
// };

// import { useState } from "react";

// export default function ProductSearchForm({ onSearch }: ProductSearchFormProps) {
//   const [keyword, setKeyword] = useState("");

//   const handleSearch = () => {
//     if (onSearch) {
//       onSearch(keyword);
//     }
//   };

//   return (
//     <div className="flex gap-2">
//       <input
//         type="text"
//         value={keyword}
//         onChange={(e) => setKeyword(e.target.value)}
//         placeholder="商品名で検索する🔍"
//         className="
//           flex-1 rounded-md
//           border border-text-base
//           bg-white px-3 py-2
//           text-sm text-text-base
//           placeholder:text-text-base/50
//           focus:outline-none
//           focus:ring-2 focus:ring-primary/40
//         "
//       />
//       <button
//         onClick={handleSearch}
//         className="
//           rounded-md bg-primary
//           px-4 py-2
//           text-sm font-semibold text-white
//         "
//       >
//         検索
//       </button>
//     </div>
//   );
// }

"use client";

type ProductSearchFormProps = {
  onSearch?: (keyword: string) => void;
};

import { useState } from "react";
import { useRouter } from "next/navigation"; // 追加

export default function ProductSearchForm({ onSearch }: ProductSearchFormProps) {
  const [keyword, setKeyword] = useState("");
  const router = useRouter(); // 追加

  const handleSearch = () => {
    if (!keyword.trim()) return; // 🆕 空検索防止

    //  ここが navigation（画面遷移）
    router.push(`/search?q=${encodeURIComponent(keyword)}`);

    // 既存の onSearch も必要なら残す
    if (onSearch) {
      onSearch(keyword);
    }
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="商品名で検索する🔍"
        className="
          flex-1 rounded-md
          border border-text-base
          bg-white px-3 py-2
          text-sm text-text-base
          placeholder:text-text-base/50
          focus:outline-none
          focus:ring-2 focus:ring-primary/40
        "
      />
      <button
        onClick={handleSearch}
        className="
          rounded-md bg-primary
          px-4 py-2
          text-sm font-semibold text-white
        "
      >
        検索
      </button>
    </div>
  );
}
