"use client"

import { useState, useEffect, useCallback } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useLocale } from "next-intl"
import { useProductFilters } from "@/context/product-filter-context"
import { motion } from "framer-motion"

export function ProductSearch() {
  const locale = useLocale()
  const isRTL = locale === "ar"
  const { filters, updateFilter } = useProductFilters()
  const [localSearch, setLocalSearch] = useState(filters.search)

  // Update local search when filters change from other sources
  useEffect(() => {
    setLocalSearch(filters.search)
  }, [filters.search])

  // Real-time search with debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      updateFilter('search', localSearch)
    }, 300) // 300ms debounce delay

    return () => clearTimeout(timeoutId)
  }, [localSearch, updateFilter])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch(e.target.value)
  }, [])

  const clearSearch = useCallback(() => {
    setLocalSearch("")
    updateFilter('search', "")
  }, [updateFilter])

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <div className="relative">
        <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400`} />
        <Input
          type="text"
          placeholder={isRTL ? "البحث عن المنتجات..." : "Search products..."}
          value={localSearch}
          onChange={handleInputChange}
          className={`${isRTL ? 'pr-10 pl-12' : 'pl-10 pr-12'} h-12 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500`}
        />
        {localSearch && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={clearSearch}
            className={`absolute ${isRTL ? 'left-1' : 'right-1'} top-1/2 transform -translate-y-1/2 h-10 w-10 text-gray-400 hover:text-gray-600`}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </motion.div>
  )
}
