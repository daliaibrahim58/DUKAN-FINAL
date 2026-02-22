"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { useGetAllProductsQuery } from "@/redux/features/productApi";
import { ProductsGrid } from "@/components/products/ProductsGrid";
import { ProductsPagination } from "@/components/products/ProductsPagination";
import { motion } from "framer-motion";
import { Search, Package } from "lucide-react";
import { Button } from "@/components/shared/button";
import { Link } from "@/i18n/routing";

function SearchResults() {
  const locale = useLocale();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1");
  const limit = 12;

  const { data, isLoading, error } = useGetAllProductsQuery({
    search: searchQuery,
    page,
    limit,
    locale,
  });

  const products = data?.data?.products || [];
  const totalPages = data?.data?.totalPages || 0;
  const total = data?.data?.total || 0;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Loading state */}
          <div className="text-center">
            <div className="animate-spin h-8 w-8 border-4 border-blue-900 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600">
              {locale === "ar" ? "جاري البحث..." : "Searching..."}
            </p>
          </div>

          {/* Loading skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm p-4 animate-pulse"
              >
                <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                <div className="space-y-2">
                  <div className="bg-gray-200 h-4 rounded w-3/4"></div>
                  <div className="bg-gray-200 h-4 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="text-red-500 mb-4">
            <Package className="h-16 w-16 mx-auto mb-4 opacity-50" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {locale === "ar" ? "خطأ في البحث" : "Search Error"}
          </h2>
          <p className="text-gray-600 mb-6">
            {locale === "ar"
              ? "حدث خطأ أثناء البحث. يرجى المحاولة مرة أخرى."
              : "An error occurred while searching. Please try again."}
          </p>
          <Link href="/products">
            <Button>
              {locale === "ar" ? "تصفح جميع المنتجات" : "Browse All Products"}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Search header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Search className="h-6 w-6 text-blue-900" />
            <h1 className="text-2xl lg:text-3xl font-bold text-blue-950">
              {locale === "ar" ? "نتائج البحث" : "Search Results"}
            </h1>
          </div>

          {searchQuery && (
            <p className="text-lg text-gray-600 mb-2">
              {locale === "ar" ? (
                <>
                  البحث عن: "
                  <span className="font-semibold text-blue-900">
                    {searchQuery}
                  </span>
                  "
                </>
              ) : (
                <>
                  Searching for: "
                  <span className="font-semibold text-blue-900">
                    {searchQuery}
                  </span>
                  "
                </>
              )}
            </p>
          )}

          <p className="text-sm text-gray-500">
            {locale === "ar"
              ? `تم العثور على ${total} منتج`
              : `Found ${total} product${total !== 1 ? "s" : ""}`}
          </p>
        </motion.div>

        {/* Search results */}
        {products.length > 0 ? (
          <>
            <ProductsGrid products={products} locale={locale} />

            {totalPages > 1 && (
              <ProductsPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={(newPage) => {
                  const url = new URL(window.location.href);
                  url.searchParams.set("page", newPage.toString());
                  window.history.pushState({}, "", url.toString());
                  window.location.reload();
                }}
              />
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-6">
              <Search className="h-20 w-20 mx-auto mb-4 opacity-50" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {locale === "ar" ? "لم يتم العثور على نتائج" : "No Results Found"}
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {locale === "ar"
                ? `لم نتمكن من العثور على أي منتجات تطابق "${searchQuery}". جرب البحث بكلمات أخرى.`
                : `We couldn't find any products matching "${searchQuery}". Try searching with different keywords.`}
            </p>

            <div className="space-y-4">
              <div className="text-sm text-gray-500">
                <p className="font-semibold mb-2">
                  {locale === "ar" ? "اقتراحات للبحث:" : "Search suggestions:"}
                </p>
                <ul className="space-y-1">
                  <li>
                    {locale === "ar"
                      ? "• تأكد من كتابة الكلمات بشكل صحيح"
                      : "• Check your spelling"}
                  </li>
                  <li>
                    {locale === "ar"
                      ? "• جرب كلمات أكثر عمومية"
                      : "• Try more general keywords"}
                  </li>
                  <li>
                    {locale === "ar"
                      ? "• استخدم كلمات أقل في البحث"
                      : "• Use fewer keywords"}
                  </li>
                </ul>
              </div>

              <Link href="/products">
                <Button className="mt-6">
                  {locale === "ar"
                    ? "تصفح جميع المنتجات"
                    : "Browse All Products"}
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function SearchClient() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin h-8 w-8 border-4 border-blue-900 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600">Loading search results...</p>
          </div>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
