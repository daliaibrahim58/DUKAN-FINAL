"use client";

import { useState } from "react";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { useGetParentCategoriesQuery } from "@/redux/features/categoryApi";
import { ChevronRight, ChevronLeft } from "lucide-react";

type CategoryNavProps = {
  variant?: "desktop" | "mobile";
  onItemClick?: () => void;
};

const CategoryNav = ({ variant = "desktop", onItemClick }: CategoryNavProps) => {
  const isRTL = useLocale() === "ar";
  const isMobile = variant === "mobile";

  const { data: categoriesData } = useGetParentCategoriesQuery();
  const parentCategories = categoriesData?.data.categories || [];

  return (
    <nav
      className={`
        flex
        ${isMobile ? "flex-col divide-y divide-gray-200" : "flex-row items-center"}
        ${isMobile ? "" : "whitespace-nowrap overflow-x-auto"}
        text-sm font-medium p-3.5
      `}
    >
      {/* Home / All link */}
      <Link
        href="/products"
        onClick={onItemClick}
        className="px-3 pb-2 md:py-1  hover:text-primary font-bold transition-colors"
      >
        {isRTL ? "الكل" : "Home"}
      </Link>

      {parentCategories.map((category, index) => (
        <div key={category._id} className="flex items-center">
          {/* Icon between links, only for desktop and not before first item */}
          {!isMobile && (
            <span className="mx-2 text-gray-400 select-none">
              {isRTL ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </span>
          )}

          <Link
            href={`/category/${category.slug}`}
            onClick={onItemClick}
            className="px-3 py-3 md:py-1 hover:text-primary font-bold transition-colors"
          >
            {category.name}
          </Link>
        </div>
      ))}
    </nav>
  );
};

export default CategoryNav;
