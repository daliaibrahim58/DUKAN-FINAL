"use client"

import type React from "react"

import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, Filter, X, Sparkles } from "lucide-react"
import { useState } from "react"
import { useLocale } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import { useProductFilters } from "@/context/product-filter-context"
import { useGetAllCategoriesQuery } from "@/redux/features/categoryApi"
import { useGetAllVendorsQuery } from "@/redux/features/vendors/vendorsApi"

interface FilterSectionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

const FilterSection = ({ title, children, defaultOpen = true }: FilterSectionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const locale = useLocale()
  const isRTL = locale === "ar"

  return (
    <motion.div
      className="border-b border-gray-100 pb-3 sm:pb-4 mb-3 sm:mb-4 last:border-b-0"
      initial={false}
      animate={{
        borderColor: isOpen ? "#000000" : "#f3f4f6",
        transition: { duration: 0.3 },
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full text-left group py-1"
      >
        <motion.h3
          className="font-medium sm:font-semibold text-sm sm:text-base text-black flex items-center gap-1.5 sm:gap-2"
          whileHover={{ x: isRTL ? -2 : 2 }}
        >
          <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-black opacity-70" />
          </motion.span>
          {title}
        </motion.h3>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
          ) : (
            <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 group-hover:text-black" />
          )}
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: "auto",
              transition: {
                opacity: { duration: 0.2 },
                height: { duration: 0.3 },
              },
            }}
            exit={{
              opacity: 0,
              height: 0,
              transition: {
                opacity: { duration: 0.1 },
                height: { duration: 0.2 },
              },
            }}
            className="overflow-hidden"
          >
            <div className="mt-2 sm:mt-3 space-y-2 sm:space-y-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function ProductFilters() {
  const locale = useLocale()
  const isRTL = locale === "ar"
  const { filters, updateFilter, clearAllFilters, getActiveFilterCount } = useProductFilters()

  // Fetch real data from APIs
  const { data: categoriesData, isLoading: categoriesLoading } = useGetAllCategoriesQuery()
  const { data: vendorsData, isLoading: vendorsLoading } = useGetAllVendorsQuery()

  // Use real data if available, fallback to sample data
  const categories = categoriesData?.data?.categories?.map(cat => ({
    id: cat._id,
    name: cat.name
  })) || []

  const vendors = vendorsData?.data?.vendors?.map((vendor: any) => ({
    id: vendor._id,
    name: vendor.shopName
  })) || []


  const toggleFilter = (type: 'categories' | 'vendors' | 'colors' | 'ratings', id: string) => {
    const currentArray = filters[type]
    const newArray = currentArray.includes(id) 
      ? currentArray.filter(item => item !== id)
      : [...currentArray, id]
    updateFilter(type, newArray)
  }

  const getFilterDisplayName = (filterId: string, type: string) => {
    switch (type) {
      case 'categories':
        return categories.find(c => c.id === filterId)?.name || filterId
      case 'vendors':
        return vendors.find((v: any) => v.id === filterId)?.name || filterId
      case 'colors':
        const colors = [
          { id: "red", name: isRTL ? "أحمر" : "Red" },
          { id: "blue", name: isRTL ? "أزرق" : "Blue" },
          { id: "green", name: isRTL ? "أخضر" : "Green" },
          { id: "black", name: isRTL ? "أسود" : "Black" },
          { id: "white", name: isRTL ? "أبيض" : "White" },
          { id: "yellow", name: isRTL ? "أصفر" : "Yellow" },
        ]
        return colors.find(c => c.id === filterId)?.name || filterId
      case 'ratings':
        const ratings = [
          { id: "5", name: isRTL ? "5 نجوم" : "5 Stars" },
          { id: "4", name: isRTL ? "4 نجوم فأكثر" : "4+ Stars" },
          { id: "3", name: isRTL ? "3 نجوم فأكثر" : "3+ Stars" },
        ]
        return ratings.find(r => r.id === filterId)?.name || filterId
      default:
        return filterId
    }
  }

  const getAllActiveFilters = () => {
    const activeFilters: Array<{id: string, type: string, displayName: string}> = []
    
    filters.categories.forEach(id => activeFilters.push({
      id, 
      type: 'categories', 
      displayName: getFilterDisplayName(id, 'categories')
    }))
    
    filters.vendors.forEach(id => activeFilters.push({
      id, 
      type: 'vendors', 
      displayName: getFilterDisplayName(id, 'vendors')
    }))
    
    return activeFilters
  }

  const activeFilters = getAllActiveFilters()

  return (
    <motion.div
      className="w-full h-full"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4 sm:mb-5">
        <motion.h2
          className="text-base sm:text-lg font-semibold sm:font-bold text-black flex items-center gap-1.5 sm:gap-2"
          whileHover={{ scale: 1.02 }}
        >
          <Filter className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
          {isRTL ? "تصفية المنتجات" : "Product Filters"}
        </motion.h2>
        {activeFilters.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs sm:text-sm text-black hover:text-gray-700 flex items-center gap-1 px-2 sm:px-3"
              onClick={clearAllFilters}
            >
              <X className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{isRTL ? "مسح الكل" : "Clear All"}</span>
              <span className="sm:hidden">{isRTL ? "مسح" : "Clear"}</span>
            </Button>
          </motion.div>
        )}
      </div>

      {/* Active Filters Badges */}
      <AnimatePresence>
        {activeFilters.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-3 sm:mb-4 flex flex-wrap gap-1.5 sm:gap-2"
          >
            {activeFilters.slice(0, 6).map((filter) => (
              <motion.div
                key={`${filter.type}-${filter.id}`}
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-gray-50 text-black text-xs px-2 sm:px-3 py-1 rounded-full flex items-center gap-1"
              >
                <span className="truncate max-w-20 sm:max-w-none">{filter.displayName}</span>
                <button 
                  onClick={() => {
                    if (filter.type === 'price') {
                      updateFilter('priceRange', [0, 10000])
                    } else {
                      toggleFilter(filter.type as any, filter.id)
                    }
                  }} 
                  className="text-black hover:text-gray-700"
                >
                  <X className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                </button>
              </motion.div>
            ))}
            {activeFilters.length > 6 && (
              <div className="bg-gray-100 text-gray-600 text-xs px-2 sm:px-3 py-1 rounded-full">
                +{activeFilters.length - 6}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Sections */}
      <div className="space-y-1 sm:space-y-2">
        {/* Categories */}
        <FilterSection title={isRTL ? "الفئة" : "Category"}>
          <div className="grid grid-cols-1 gap-1.5 sm:gap-2">
            {categoriesLoading ? (
              // Loading skeleton
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center space-x-2  py-0.5">
                  <div className="h-3.5 w-3.5 sm:h-4 sm:w-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded w-20 animate-pulse" />
                </div>
              ))
            ) : (
              categories.map((category) => (
                <motion.div
                  key={category.id}
                  whileHover={{ x: isRTL ? -2 : 2 }}
                  className="flex items-center space-x-2  py-0.5"
                >
                  <Checkbox
                    id={`category-${category.id}`}
                    checked={filters.categories.includes(category.id)}
                    onCheckedChange={() => toggleFilter('categories', category.id)}
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                  />
                  <label
                    htmlFor={`category-${category.id}`}
                    className="text-xs sm:text-sm text-gray-700 cursor-pointer flex-1"
                  >
                    {category.name}
                  </label>
                </motion.div>
              ))
            )}
          </div>
        </FilterSection>

        {/* Price Range */}

        {/* Vendors */}
        <FilterSection title={isRTL ? "الماركات" : "Brands"}>
          <div className="grid grid-cols-1 gap-1.5 sm:gap-2 max-h-32 sm:max-h-40 overflow-y-auto">
            {vendorsLoading ? (
              // Loading skeleton
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center space-x-2  py-0.5">
                  <div className="h-3.5 w-3.5 sm:h-4 sm:w-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded w-16 animate-pulse" />
                </div>
              ))
            ) : (
              vendors.map((vendor: any) => (
                <motion.div
                  key={vendor.id}
                  whileHover={{ x: isRTL ? -2 : 2 }}
                  className="flex items-center space-x-2  py-0.5"
                >
                  <Checkbox
                    id={`vendor-${vendor.id}`}
                    checked={filters.vendors.includes(vendor.id)}
                    onCheckedChange={() => toggleFilter('vendors', vendor.id)}
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                  />
                  <label htmlFor={`vendor-${vendor.id}`} className="text-xs sm:text-sm text-gray-700 cursor-pointer flex-1">
                    {vendor.name}
                  </label>
                </motion.div>
              ))
            )}
          </div>
        </FilterSection>

      </div>

      {/* Apply Button */}
      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} className="mt-4 sm:mt-6">
        <Button
          className="w-full bg-black hover:bg-gray-800 text-white text-sm sm:text-base py-2 sm:py-2.5"
          onClick={() => console.log("Filters applied", { filters })}
        >
          {isRTL ? "تطبيق الفلتر" : "Apply Filters"}
          {getActiveFilterCount() > 0 && (
            <span className="ml-2 bg-gray-700 text-xs px-1.5 py-0.5 rounded-full">{getActiveFilterCount()}</span>
          )}
        </Button>
      </motion.div>
    </motion.div>
  )
}
