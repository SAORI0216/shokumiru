"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Header from "@/app/components/Header";
import FilterPopup from "@/app/components/FilterPopup";
import { FiltersState } from "@/app/lib/types/filter";
import AuthGuard from "@/app/components/AuthGuard";

const emptyFilter = {
  allergies: [],
  restrictionSelected: [],
  nutritionSelected: [],
  uncheckedAdditives: [],
};

export default function WithHeaderLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeTarget, setActiveTarget] = useState<"self" | "family">("self");

  const [filters, setFilters] = useState<FiltersState>({
    self: { name: "ユーザー1", filter: emptyFilter },
    family: { name: "ユーザー2", filter: emptyFilter },
  });

  /* localStorage 復元 */
  useEffect(() => {
    const saved = localStorage.getItem("myFilters");
    if (saved) {
      setFilters(JSON.parse(saved));
    }
  }, []);

  const saveFilters = () => {
    localStorage.setItem("myFilters", JSON.stringify(filters));
  };

  return (
    <AuthGuard>
      <Header onFilterClick={() => setIsFilterOpen(true)} />

      <div key={pathname} className="animate-fade-in">
        {children}
      </div>

      <FilterPopup
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        activeTarget={activeTarget}
        setActiveTarget={setActiveTarget}
        filters={filters}
        setFilters={setFilters}
        onSave={saveFilters}
      />
    </AuthGuard>
  );
}
