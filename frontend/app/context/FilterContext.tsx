"use client";
import { createContext, useContext, useState } from "react";

const FilterContext = createContext<{
  filterId: number | null;
  setFilterId: (id: number | null) => void;
}>({
  filterId: null,
  setFilterId: () => {},
});

export const FilterProvider = ({ children }: { children: React.ReactNode }) => {
  const [filterId, setFilterId] = useState<number | null>(null);
  return (
    <FilterContext.Provider value={{ filterId, setFilterId }}>{children}</FilterContext.Provider>
  );
};

export const useFilter = () => useContext(FilterContext);
