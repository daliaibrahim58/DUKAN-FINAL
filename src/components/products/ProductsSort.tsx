"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shared/select";
import { useLocale } from "next-intl";
import { useProductSort } from "@/context/ProductSortContext";
import { cn } from "@/lib/utils";

export function ProductsSort({ className }: { className?: string }) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const { sortBy, setSortBy } = useProductSort();

  return (
    <div className={cn("flex items-center gap-2 ml-3 md:mr-24", className)}>
      <span className="text-sm text-gray-600 whitespace-nowrap">
        {isRTL ? "ترتيب حسب:" : "Sort by:"}
      </span>
      <Select value={sortBy} onValueChange={setSortBy}>
        <SelectTrigger className="w-[180px] flex-row-reverse">
          <SelectValue placeholder={isRTL ? "الأكثر شهرة" : "Most Popular"} />
        </SelectTrigger>
        <SelectContent className={`min-w-full ${isRTL ? "right-0" : "left-0"}`}>
          <SelectItem value="popular">
            {isRTL ? "الأكثر شهرة" : "Most Popular"}
          </SelectItem>
          <SelectItem value="newest">{isRTL ? "الأحدث" : "Newest"}</SelectItem>
          <SelectItem value="price-low">
            {isRTL ? "السعر: منخفض إلى مرتفع" : "Price: Low to High"}
          </SelectItem>
          <SelectItem value="price-high">
            {isRTL ? "السعر: مرتفع إلى منخفض" : "Price: High to Low"}
          </SelectItem>
          <SelectItem value="rating">
            {isRTL ? "أعلى التقييمات" : "Highest Rated"}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
