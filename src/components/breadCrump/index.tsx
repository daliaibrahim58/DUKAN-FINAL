"use client";
import React from "react";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";

interface BreadcrumbItemType {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItemType[];
  homeHref?: string;
  showHomeIcon?: boolean;
  separator?: React.ReactNode;
  className?: string;
  lastItemAsTitle?: boolean;
  customTitle?: string;
  titleClassName?: string;
}

export function CustomBreadcrumb({
  items,
  homeHref = "/",
  showHomeIcon = true,
  separator = <ChevronLeft className="h-4 w-4 mt-6" />,
  className,
  lastItemAsTitle = false,
  customTitle,
  titleClassName = "text-3xl font-semibold mt-2",
}: BreadcrumbsProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  // Create a copy of items to avoid modifying the original array
  const breadcrumbItems = [...items];
  const lastItem =
    breadcrumbItems.length > 0
      ? breadcrumbItems[breadcrumbItems.length - 1]
      : null;

  // If lastItemAsTitle is true and there's no customTitle, remove the last item from breadcrumbs
  if (lastItemAsTitle && !customTitle && lastItem) {
    breadcrumbItems.pop();
  }

  return (
    <div>
      <Breadcrumb className={className}>
        <BreadcrumbList>
          {showHomeIcon && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={homeHref}>
                    <Home
                      className={`h-4 w-4 mt-5 ${isRTL ? "mr-5" : "ml-5"}`}
                    />
                    <span className="sr-only">Home</span>
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
            </>
          )}

          {breadcrumbItems.map((item, index) => {
            const isLastItem = index === breadcrumbItems.length - 1;

            return (
              <React.Fragment key={item.label}>
                <BreadcrumbItem className="mt-6">
                  {isLastItem ? (
                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={item.href || "#"}>{item.label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>

                {!isLastItem && (
                  <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
                )}
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>

      {/* Display title if lastItemAsTitle is true or customTitle is provided */}
      {((lastItemAsTitle && lastItem) || customTitle) && (
        <h1 className={titleClassName}>{customTitle || lastItem?.label}</h1>
      )}
    </div>
  );
}
