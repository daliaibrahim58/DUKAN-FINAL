'use client';
import React, { useState } from 'react';
import { ICategory } from '@/types/category';
import { Link } from '@/i18n/routing';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface CategorySidebarProps {
  categories: ICategory[];
  locale: string;
  currentCategoryId?: string;
}

interface CategoryItemProps {
  category: ICategory;
  locale: string;
  currentCategoryId?: string;
  level?: number;
}

function CategoryItem({ category, locale, currentCategoryId, level = 0 }: CategoryItemProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = category.children && category.children.length > 0;
  const isActive = currentCategoryId === category._id;

  return (
    <div className={`${level > 0 ? 'ml-4' : ''}`}>
      <div className="flex items-center justify-between py-2">
        <Link
          href={`/category/${category.slug}`}
          className={`flex-1 text-sm hover:text-primary transition-colors ${
            isActive ? 'text-primary font-medium' : 'text-gray-700'
          }`}
        >
          {category.name}
        </Link>
        {hasChildren && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
      
      {hasChildren && isExpanded && (
        <div className="mt-1">
          {category.children!.map((child) => (
            <CategoryItem
              key={child._id}
              category={child}
              locale={locale}
              currentCategoryId={currentCategoryId}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function CategorySidebar({ categories, locale, currentCategoryId }: CategorySidebarProps) {
  const t = useTranslations('Category');

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        {t('shopBy')}
      </h3>
      
      <div className="space-y-1">
        {categories.map((category) => (
          <CategoryItem
            key={category._id}
            category={category}
            locale={locale}
            currentCategoryId={currentCategoryId}
          />
        ))}
      </div>
    </div>
  );
}
