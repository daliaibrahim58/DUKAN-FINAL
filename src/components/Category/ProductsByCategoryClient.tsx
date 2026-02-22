'use client';
import React, { useState } from 'react';
import { ICategory } from '@/types/category';
import { ProductsGrid } from '../products/ProductsGrid';
import { ProductsPagination } from '../products/ProductsPagination';
import { useGetProductsByCategoryQuery } from '@/redux/features/categoryApi';

interface ProductsByCategoryClientProps {
  category: ICategory;
  locale: string;
  allCategories: ICategory[];
}

export function ProductsByCategoryClient({ 
  category, 
  locale, 
  allCategories 
}: ProductsByCategoryClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const { 
    data: productsData, 
    isLoading: productsLoading,
    error: productsError 
  } = useGetProductsByCategoryQuery({
    categoryId: category._id,
    page: currentPage,
    sortBy,
    locale
  });
  
  const products = productsData?.data.products || [];
  const totalPages = productsData?.data.totalPages || 0;

  return (
    <>
      {/* Products Grid */}
      {productsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
              <div className="h-48 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      ) : productsError ? (
        <div className="text-center py-12">
          <p className="text-red-500 text-lg">
            {locale === 'ar' ? 'خطأ في تحميل المنتجات' : 'Error loading products'}
          </p>
        </div>
      ) : (
        <ProductsGrid 
          products={products}
          locale={locale}
        />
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
