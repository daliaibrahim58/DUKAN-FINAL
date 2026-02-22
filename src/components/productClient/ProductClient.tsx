"use client";

import { useState, useMemo, useEffect } from "react";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductsGrid } from "@/components/products/ProductsGrid";
import { ProductsSort } from "@/components/products/ProductsSort";
import { ProductsPagination } from "@/components/products/ProductsPagination";
import { ProductSearch } from "@/components/products/ProductSearch";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { useGetAllProductsQuery } from "@/redux/features/productApi";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ProductFilterProvider,
  useProductFilters,
} from "@/context/product-filter-context";
import {
  ProductSortProvider,
  useProductSort,
} from "@/context/ProductSortContext";
import { useSearchParams } from "next/navigation";
import { getFinalDiscount } from "@/utils/getProductOffers";

function ProductsPageContent() {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const { filters, getActiveFilterCount } = useProductFilters();
  const { sortBy } = useProductSort();
  const searchParams = useSearchParams();

  // Build API parameters from filters + sort + page
  const apiParams = useMemo(() => {
    const params: any = {
      page: currentPage,
      limit: 12,
      locale,
      sortBy: "basePrice", // default
      sort: "asc", // default
    };

    if (filters.search.trim()) params.search = filters.search.trim();
    if (filters.categories.length > 0)
      params.categoryId = filters.categories.join(",");
    const urlVendor = searchParams.get("vendor");
    if (filters.vendors.length > 0) params.vendor = filters.vendors.join(",");
    else if (urlVendor) params.vendor = urlVendor;

    const sortMapping: Record<string, { sortBy: string; sort: string }> = {
      newest: { sortBy: "createdAt", sort: "desc" },
      "price-low": { sortBy: "basePrice", sort: "asc" },
      "price-high": { sortBy: "basePrice", sort: "desc" },
      rating: { sortBy: "rating", sort: "desc" },
      popular: { sortBy: "basePrice", sort: "asc" },
    };

    if (sortBy && sortMapping[sortBy]) {
      params.sortBy = sortMapping[sortBy].sortBy;
      params.sort = sortMapping[sortBy].sort;
    }

    return params;
  }, [currentPage, locale, filters, sortBy, searchParams]);

  const { data, isLoading, isError, refetch } = useGetAllProductsQuery(
    apiParams,
    {
      refetchOnMountOrArgChange: true,
    }
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const productsWithFinalPrice = useMemo(() => {
    if (!data?.data?.products) return [];

    return data.data.products.map((product) => {
      const { finalPrice } = getFinalDiscount(product); // use hook هنا داخل map
      return {
        ...product,
        finalPrice,
      };
    });
  }, [data]);

  const sortedProducts = useMemo(() => {
    if (!productsWithFinalPrice) return [];

    const productsCopy = [...productsWithFinalPrice];

    switch (sortBy) {
      case "price-low":
        return productsCopy.sort((a, b) => a.finalPrice - b.finalPrice);
      case "price-high":
        return productsCopy.sort((a, b) => b.finalPrice - a.finalPrice);
      case "newest":
        return productsCopy.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      case "rating":
        return productsCopy.sort((a, b) => b.rating - a.rating);
      default:
        return productsCopy;
    }
  }, [productsWithFinalPrice, sortBy]);

  console.log(
    `Fetching products: page=${currentPage}, sortBy=${apiParams.sortBy}, sort=${apiParams.sort}`
  );
  sortedProducts.forEach((product, index) => {
    console.log(`Product ${index + 1} price: ${product.pricing.basePrice}`);
  });

  if (isError) {
    return (
      <div className="container mx-auto py-8 px-4 text-center">
        <div className="max-w-md mx-auto p-6 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 font-medium">
            {isRTL ? "حدث خطأ أثناء جلب المنتجات" : "Error loading products"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 sm:mb-8 lg:mb-10"
        >
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[rgb(249,130,47)] mb-2 sm:mb-3">
              {isRTL ? "جميع المنتجات" : "All Products"}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
              {isRTL
                ? "تصفح مجموعتنا الكاملة من المنتجات عالية الجودة"
                : "Browse our complete collection of high-quality products"}
            </p>
          </div>
        </motion.div>

        {/* Search Bar */}
        <ProductSearch />

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-4">
          <Sheet open={showMobileFilters} onOpenChange={setShowMobileFilters}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="w-full sm:w-auto bg-transparent relative"
              >
                <Filter className="w-4 h-4 mr-2" />
                {isRTL ? "الفلاتر" : "Filters"}
                {getActiveFilterCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getActiveFilterCount()}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side={isRTL ? "right" : "left"}
              className="w-full sm:w-80"
            >
              <SheetHeader>
                <SheetTitle>
                  {isRTL ? "تصفية المنتجات" : "Filter Products"}
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <ProductFilters />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 xl:gap-12">
          {/* Desktop Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:block w-full lg:w-64 xl:w-72 flex-shrink-0"
          >
            <div className="sticky top-4">
              <div className="bg-white rounded-lg shadow-sm border p-4 lg:p-6">
                <h2 className="text-lg font-semibold text-[rgb(249,130,47)] mb-4">
                  {isRTL ? "تصفية المنتجات" : "Filter Products"}
                </h2>
                <ProductFilters />
              </div>
            </div>
          </motion.div>

          {/* Products Content */}
          <div className="flex-1 min-w-0">
            {/* Sort and Results Count */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-4 sm:mb-6"
            >
              <div className="bg-white rounded-lg shadow-sm border p-4">
                {/* flex-col stacks them, items-center centers them horizontally */}
                <div className="flex flex-col md:flex-row md:justify-center items-center gap-3">
                  {/* Text Container: Centered */}
                  {!isLoading && (
                    <div className="flex w-full justify-center md:justify-start">
                      <span className="text-sm text-gray-500">
                        {isRTL
                          ? `عرض ${data?.data?.products.length || 0} من ${
                              data?.data?.total || 0
                            } منتجات`
                          : `Showing ${data?.data?.products.length || 0} of ${
                              data?.data?.total || 0
                            } products`}
                      </span>
                    </div>
                  )}

                  {/* Dropdown Container: Centered */}
                  <div className="flex justify-center md:justify-end w-full">
                    <ProductsSort />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Products Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {isLoading ? (
                <div className="bg-white rounded-lg shadow-sm border p-6 sm:p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div key={index} className="animate-pulse">
                        <div className="bg-gray-200 aspect-square rounded-lg mb-3"></div>
                        <div className="space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
                    <ProductsGrid
                      key={JSON.stringify(apiParams)}
                      products={sortedProducts}
                      locale={locale}
                    />
                  </div>

                  {/* Pagination */}
                  {data?.data?.totalPages && (
                    <div className="flex justify-center">
                      <ProductsPagination
                        currentPage={currentPage}
                        totalPages={data?.data?.totalPages || 1}
                        onPageChange={setCurrentPage}
                      />
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsClient() {
  return (
    <ProductFilterProvider>
      <ProductSortProvider>
        <ProductsPageContent />
      </ProductSortProvider>
    </ProductFilterProvider>
  );
}
