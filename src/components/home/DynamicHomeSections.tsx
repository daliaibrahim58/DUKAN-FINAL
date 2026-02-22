"use client";
import React from "react";
import { useGetHomeSectionsQuery } from "@/redux/features/homeSectionsApi";
import { SliderSection } from "./sections/SliderSection";
import { ImageGridSection } from "./sections/ImageGridSection";
import { BannerSection } from "./sections/BannerSection";
import { ProductSliderSection } from "./sections/ProductSliderSection";
import { useLocale } from "next-intl";

interface DynamicHomeSectionsProps {
  className?: string;
}

export function DynamicHomeSections({
  className = "",
}: DynamicHomeSectionsProps) {
  const locale = useLocale();
  const {
    data: sectionsData,
    isLoading,
    error,
  } = useGetHomeSectionsQuery({ locale });

  if (isLoading) {
    return (
      <div className={`w-full ${className}`}>
        <div className="container mx-auto px-4 py-8">
          <div className="space-y-8">
            {/* Loading skeleton for sections */}
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
                <div className="h-64 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`w-full ${className}`}>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {locale === "ar"
                ? "خطأ في تحميل الأقسام"
                : "Error Loading Sections"}
            </h2>
            <p className="text-gray-600">
              {locale === "ar"
                ? "عذراً، حدث خطأ أثناء تحميل أقسام الصفحة الرئيسية"
                : "Sorry, there was an error loading the home page sections"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Handle different possible response structures
  const sections = sectionsData?.data?.sections || [];

  // Debug logging
  console.log("DynamicHomeSections Debug:", {
    sectionsData,
    sections,
    sectionsLength: sections?.length || 0,
    firstSection: sections?.[0],
  });

  if (!sections || sections.length === 0) {
    return (
      <div className={`w-full ${className}`}>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {locale === "ar"
                ? "لا توجد أقسام متاحة"
                : "No Sections Available"}
            </h2>
            <p className="text-gray-600">
              {locale === "ar"
                ? "لا توجد أقسام للعرض في الوقت الحالي"
                : "No sections are available to display at the moment"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Sort sections by order
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  return (
    <div className={`w-full ${className}`}>
      {sortedSections.map((section, index) => {
        if (!section.isActive) return null;

        const isFirst = index === 0;

        return (
          <div
            key={section.id}
            className={`
        ${isFirst ? "mt-0" : "mt-0 md:mt-10 lg:mt-6"}`}
          >
            {(() => {
              switch (section.type) {
                case "slider":
                  return <SliderSection section={section} locale={locale} />;

                case "image_grid":
                  return (
                    <ImageGridSection
                      section={section}
                      locale={locale}
                      isFirst={isFirst}
                    />
                  );

                case "banner":
                  return <BannerSection section={section} locale={locale} />;

                case "product_slider":
                  return (
                    <ProductSliderSection section={section} locale={locale} />
                  );

                default:
                  return null;
              }
            })()}
          </div>
        );
      })}
    </div>
  );
}
