"use client";

import { Button } from "@/components/shared/button";
import { useLocale } from "next-intl";

interface ProductsPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function ProductsPagination({
  currentPage,
  totalPages,
  onPageChange,
}: ProductsPaginationProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";

  // تحديد أرقام الصفحات التي ستظهر
  let startPage = 1;
  let endPage = totalPages;

  if (totalPages > 5) {
    if (currentPage <= 3) {
      startPage = 1;
      endPage = 5;
    } else if (currentPage >= totalPages - 2) {
      startPage = totalPages - 4;
      endPage = totalPages;
    } else {
      startPage = currentPage - 2;
      endPage = currentPage + 2;
    }
  }

  const pageButtons = [];
  for (let i = startPage; i <= endPage; i++) pageButtons.push(i);

  return (
    <div className="flex items-center justify-center gap-1 mt-8 overflow-x-auto flex-nowrap">
      {/* أول رقم و ... إذا لزم */}
      {startPage > 1 && (
        <>
          <Button
            variant={currentPage === 1 ? "default" : "outline"}
            onClick={() => onPageChange(1)}
            className="w-10 h-10 p-0 flex-shrink-0"
          >
            1
          </Button>
          {startPage > 2 && (
            <span className="px-2 flex-shrink-0 select-none">...</span>
          )}
        </>
      )}

      {/* أرقام الصفحات */}
      {pageButtons.map((page) => (
        <Button
          key={page}
          variant={currentPage === page ? "default" : "outline"}
          onClick={() => onPageChange(page)}
          className="w-10 h-10 p-0 flex-shrink-0"
        >
          {page}
        </Button>
      ))}

      {/* آخر رقم و ... إذا لزم */}
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="px-2 flex-shrink-0 select-none">...</span>
          )}
          <Button
            variant={currentPage === totalPages ? "default" : "outline"}
            onClick={() => onPageChange(totalPages)}
            className="w-10 h-10 p-0 flex-shrink-0"
          >
            {totalPages}
          </Button>
        </>
      )}
    </div>
  );
}
