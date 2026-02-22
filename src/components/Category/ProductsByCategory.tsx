"use client";
import { ICategory } from "@/types/category";
import React, { useState } from "react";
import { ProductsGrid } from "../products/ProductsGrid";
import { ProductsPagination } from "../products/ProductsPagination";
import { CustomBreadcrumb } from "../breadCrump";
import { CategoryCards } from "./CategoryCards";
import { CategorySidebar } from "./CategorySidebar";
import { PromotionalBanner } from "./PromotionalBanner";
import { ViewToggle } from "./ViewToggle";
import { useGetProductsByCategoryQuery } from "@/redux/features/categoryApi";

interface ProductsByCategoryProps {
  category: ICategory;
  locale: string;
  allCategories?: ICategory[];
  breadcrumbItems?: Array<{ label: string; href?: string }>;
}

const ProductsByCategory = ({
  category,
  locale,
  allCategories = [],
  breadcrumbItems = [],
}: ProductsByCategoryProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const {
    data: productsData,
    isLoading: productsLoading,
    error: productsError,
  } = useGetProductsByCategoryQuery({
    categoryId: category._id,
    page: currentPage,
    sortBy,
    locale,
  });

  console.log("Products data from cat ", productsData);

  const products = productsData?.data.products || [];
  const totalPages = productsData?.data.totalPages || 0;

  console.log("Products from cat ", products);

  // Get child categories
  const childCategories = category.children || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <CustomBreadcrumb
            items={breadcrumbItems}
            lastItemAsTitle={true}
            className="mb-2"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Main Content */}
          <div className="flex-1">
            {/* Child Categories */}
            {childCategories.length > 0 && (
              <div className="mb-8">
                <CategoryCards categories={childCategories} locale={locale} />
              </div>
            )}

            {/* Promotional Banner */}
            <PromotionalBanner locale={locale} />

            {/* Sort and View Toggle */}
            <ViewToggle
              onViewChange={setViewMode}
              currentView={viewMode}
              locale={locale}
            />

            {/* Products Grid */}
            <ProductsGrid products={products} locale={locale} />

            {/* Pagination */}
            <ProductsPagination
              currentPage={currentPage}
              totalPages={totalPages || 1}
              onPageChange={setCurrentPage}
            />
          </div>

          {/* Sidebar */}
          <div className="w-80 hidden lg:block">
            <CategorySidebar
              categories={allCategories}
              locale={locale}
              currentCategoryId={category._id}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsByCategory;
