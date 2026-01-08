// "use client";

// import { useState, useEffect } from "react";
// import { usePathname } from "next/navigation";
// import Header from "@/app/components/Header";
// import FilterPopup from "@/app/components/FilterPopup";
// import AuthGuard from "@/app/components/AuthGuard";
// import { fetchUserFilters } from "@/app/features/filter/filterApi";

// type ApiFilter = {
//   id: number;
//   filter_name: string;
//   filters: { [key: string]: boolean };
// };

// export default function WithHeaderLayout({ children }: { children: React.ReactNode }) {
//   const pathname = usePathname();
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [userFilters, setUserFilters] = useState<ApiFilter[]>([]);
//   const [loading, setLoading] = useState(true);

//   // 🔹 ここで選択中のフィルタIDを管理
//   const [selectedFilterId, setSelectedFilterId] = useState<number | null>(null);

//   useEffect(() => {
//     const loadFilters = async () => {
//       try {
//         const data = await fetchUserFilters();
//         setUserFilters(data.filters);
//       } catch (error) {
//         console.error("❌ フィルタ取得に失敗しました", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadFilters();
//   }, []);

//   // 選択中のフィルタ名を取得
//   const selectedFilter = userFilters.find((f) => f.id === selectedFilterId);

//   return (
//     <AuthGuard>
//       {/* ヘッダーに props で選択中のフィルタ名を渡す */}
//       <Header
//         onFilterClick={() => setIsFilterOpen(true)}
//         selectedFilterName={userFilters.find((f) => f.id === selectedFilterId)?.filter_name}
//       />

//       <div key={pathname} className="animate-fade-in">
//         {children}
//       </div>

//       <FilterPopup
//         isOpen={isFilterOpen}
//         onClose={() => setIsFilterOpen(false)}
//         userFilters={userFilters}
//         selectedFilterId={selectedFilterId}
//         setSelectedFilterId={setSelectedFilterId} // 🔹 選択を更新できるように
//       />
//     </AuthGuard>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Header from "@/app/components/Header";
import FilterPopup from "@/app/components/FilterPopup";
import AuthGuard from "@/app/components/AuthGuard";
import { fetchUserFilters } from "@/app/features/filter/filterApi";
import { FilterProvider, useFilter } from "@/app/context/FilterContext";

type ApiFilter = {
  id: number;
  filter_name: string;
  filters: { [key: string]: boolean };
};

export default function WithHeaderLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <FilterProvider>
        <HeaderWrapper>{children}</HeaderWrapper>
      </FilterProvider>
    </AuthGuard>
  );
}

function HeaderWrapper({ children }: { children: React.ReactNode }) {
  const { selectedFilterId, setSelectedFilterId } = useFilter();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [userFilters, setUserFilters] = useState<ApiFilter[]>([]);
  const [loading, setLoading] = useState(true);

  // フィルタ取得
  useEffect(() => {
    const loadFilters = async () => {
      try {
        const data = await fetchUserFilters();
        setUserFilters(data.filters);
      } catch (error) {
        console.error("❌ フィルタ取得に失敗しました", error);
      } finally {
        setLoading(false);
      }
    };
    loadFilters();
  }, []);

  const selectedFilter = userFilters.find((f) => f.id === selectedFilterId);
  const selectedFilterName = selectedFilter?.filter_name ?? null;

  return (
    <>
      {/* ヘッダー */}
      <Header onFilterClick={() => setIsFilterOpen(true)} selectedFilterName={selectedFilterName} />

      {/* ページコンテンツ */}
      <div className="animate-fade-in">{children}</div>

      {/* フィルタポップアップ */}
      {!loading && (
        <FilterPopup
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          userFilters={userFilters}
          selectedFilterId={selectedFilterId}
          setSelectedFilterId={setSelectedFilterId}
        />
      )}
    </>
  );
}
