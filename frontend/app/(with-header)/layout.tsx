"use client";

import { useState, useEffect } from "react";
import Header from "@/app/components/Header";
import FilterPopup from "@/app/components/FilterPopup";
import AuthGuard from "@/app/components/AuthGuard";
import { fetchUserFilters } from "@/app/features/filter/filterApi";
import { FilterProvider, useFilter } from "@/app/context/FilterContext";
import BottomNavigation from "@/app/components/BottomNavigation";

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

  //フィルタ取得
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
      <Header
        onFilterClick={() => setIsFilterOpen(true)}
        selectedFilterName={selectedFilterName}
      />

      {/* ページ本体 */}
      <main className="pb-[90px] animate-fade-in">
        {children}
      </main>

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

      {/* 下部固定ナビ */}
      <BottomNavigation onFilterClick={() => setIsFilterOpen(true)} />
    </>
  );
}
