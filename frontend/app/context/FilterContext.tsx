"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type FilterContextType = {
  selectedFilterId: number | null;
  setSelectedFilterId: (id: number | null) => void;
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider = ({ children }: { children: ReactNode }) => {
  const [selectedFilterId, setSelectedFilterId] = useState<number | null>(null);

  return (
    <FilterContext.Provider value={{ selectedFilterId, setSelectedFilterId }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) throw new Error("useFilter must be used within FilterProvider");
  return context;
};
