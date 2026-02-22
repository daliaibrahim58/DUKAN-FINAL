"use client"

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react"

export interface FilterState {
  categories: string[]
  vendors: string[]
  colors: string[]
  ratings: string[]
  priceRange: [number, number]
  search: string
  sortBy?: string
}

interface FilterContextType {
  filters: FilterState
  updateFilter: (key: keyof FilterState, value: any) => void
  clearAllFilters: () => void
  resetPriceRange: () => void
  getActiveFilterCount: () => number
}

const defaultFilters: FilterState = {
  categories: [],
  vendors: [],
  colors: [],
  ratings: [],
  priceRange: [0, 10000],
  search: "",
  sortBy: "popular",
}

const ProductFilterContext = createContext<FilterContextType | undefined>(undefined)

export function ProductFilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)

  const updateFilter = useCallback((key: keyof FilterState, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }))
  }, [])

  const clearAllFilters = useCallback(() => {
    setFilters(defaultFilters)
  }, [])

  const resetPriceRange = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      priceRange: [0, 10000],
    }))
  }, [])

  const getActiveFilterCount = useCallback(() => {
    let count = 0
    count += filters.categories.length
    count += filters.vendors.length
    count += filters.colors.length
    count += filters.ratings.length
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 10000) count += 1
    if (filters.search.trim()) count += 1
    return count
  }, [filters])

  const value: FilterContextType = {
    filters,
    updateFilter,
    clearAllFilters,
    resetPriceRange,
    getActiveFilterCount,
  }

  return (
    <ProductFilterContext.Provider value={value}>
      {children}
    </ProductFilterContext.Provider>
  )
}

export function useProductFilters() {
  const context = useContext(ProductFilterContext)
  if (!context) {
    throw new Error("useProductFilters must be used within a ProductFilterProvider")
  }
  return context
}
