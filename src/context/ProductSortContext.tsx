"use client";

import { createContext, useContext, useState } from "react";

export type SortValue =
  | "popular"
  | "newest"
  | "price-low"
  | "price-high"
  | "rating";

interface SortContextType {
  sortBy: SortValue;
  setSortBy: (value: SortValue) => void;
}

const ProductSortContext = createContext<SortContextType | null>(null);

export const ProductSortProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [sortBy, setSortBy] = useState<SortValue>("popular");

  return (
    <ProductSortContext.Provider value={{ sortBy, setSortBy }}>
      {children}
    </ProductSortContext.Provider>
  );
};

export const useProductSort = () => {
  const context = useContext(ProductSortContext);
  if (!context) {
    throw new Error("useProductSort must be used within ProductSortProvider");
  }
  return context;
};
