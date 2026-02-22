"use client";

import { useState, useMemo, useEffect } from "react";
import { ICategory } from "@/types/category";
import { ProductsGrid } from "../products/ProductsGrid";
import { ProductsPagination } from "../products/ProductsPagination";
import { useGetProductsByCategoryQuery } from "@/redux/features/categoryApi";
import { ProductsSort } from "../products/ProductsSort";
import {
  ProductSortProvider,
  useProductSort,
} from "@/context/ProductSortContext";
import { getFinalDiscount } from "@/utils/getProductOffers";
import { ViewToggle } from "./ViewToggle";
/* =========================
   Inner Content Component
========================= */
function CategoryProductsContent({
  category,
  locale,
  initialProducts,
}: {
  category: ICategory;
  locale: string;
  initialProducts: any;
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const { sortBy } = useProductSort();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  /* key logic */
  const shouldFetch = currentPage !== 1 || sortBy !== "popular";

  const { data, isLoading, error } = useGetProductsByCategoryQuery(
    {
      categoryId: category._id,
      page: currentPage,
      locale,
    },
    { skip: !shouldFetch }
  );

  const products = shouldFetch
    ? data?.data?.products || []
    : initialProducts?.data?.products || [];

  const totalPages = shouldFetch
    ? data?.data?.totalPages || 1
    : initialProducts?.data?.totalPages || 1;

  /* =========================
     Add finalPrice (discount)
  ========================= */
  const productsWithFinalPrice = useMemo(() => {
    if (!products) return [];

    return products.map((product: any) => {
      const { finalPrice } = getFinalDiscount(product);
      return {
        ...product,
        finalPrice,
      };
    });
  }, [products]);

  /* =========================
     Frontend Sorting
  ========================= */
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

  /* reset page on sort change */
  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy]);

  return (
    <>
      {/* Sort Dropdown */}
      <div className="flex justify-between p-5 w-full items-center">
        <ProductsSort className="md:mr-2 w-auto md:w-[30%] text-center" />

        <ViewToggle
          currentView={viewMode}
          onViewChange={setViewMode}
          locale={locale}
        />
      </div>

      {/* Products */}
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error loading products</p>
      ) : (
        <ProductsGrid products={sortedProducts} locale={locale} />
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <ProductsPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </>
  );
}

/* =========================
   Provider Wrapper
========================= */
export function CategoryProductsSection({
  category,
  locale,
  initialProducts,
}: {
  category: ICategory;
  locale: string;
  initialProducts: any;
}) {
  return (
    <ProductSortProvider>
      <CategoryProductsContent
        category={category}
        locale={locale}
        initialProducts={initialProducts}
      />
    </ProductSortProvider>
  );
}
