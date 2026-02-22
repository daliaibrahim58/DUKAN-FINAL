"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "@/i18n/routing";
import {
  HomeSection,
  ProductSliderConfig,
  ProductSliderItem,
} from "@/types/home-sections";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { ProductCard } from "@/components/products/ProductCard";

interface ProductSliderSectionProps {
  section: HomeSection<ProductSliderItem>; // Use the specialized product item type
  locale: string;
}

export function ProductSliderSection({
  section,
  locale,
}: ProductSliderSectionProps) {
  const config = section.config as ProductSliderConfig;
  const isRTL = locale === "ar";

  if (!section.items || section.items.length === 0) return null;

  const items = section.items as ProductSliderItem[];
  console.log("Items from product slider ", items);

  return (
    <section className="w-full bg-gradient-to-b from-gray-50/50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        {(section.title || section.subtitle || section.linkUrl) && (
          <div className={`mb-10 ${isRTL ? "text-right" : "text-left"}`}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                {section.title && (
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {section.title}
                  </h2>
                )}
                {section.subtitle && (
                  <p className="text-gray-600 text-lg mt-2">
                    {section.subtitle}
                  </p>
                )}
              </div>
              {section.linkUrl && (
                <Link
                  href={section.linkUrl}
                  className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:scale-105 font-semibold text-sm sm:text-base whitespace-nowrap"
                >
                  {section.linkText ||
                    (locale === "ar"
                      ? "عرض جميع المنتجات"
                      : "View All Products")}
                  <svg
                    className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Items Swiper */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 16 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            loop={section.items.length > 4}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            className="!pb-12"
          >
            {items.map((item) => {
              console.log("item product ", item.product);
              if (!item.product) return null;

              return (
                <SwiperSlide key={item.id} style={{ height: "auto" }}>
                  <div className="h-full">
                    <ProductCard
                      product={item.product}
                      showQuickActions={true}
                      showRating={false}
                      priority={false}
                    />
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Custom Navigation Buttons */}
          {config.showArrows &&
            items.length > (config.productsPerView || 4) && (
              <>
                <button
                  className={`swiper-button-prev-custom absolute top-1/2 -translate-y-1/2 z-10 ${
                    isRTL ? "right-0" : "left-0"
                  } -translate-x-4 md:-translate-x-6 bg-white shadow-xl rounded-full w-12 h-12 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200 group`}
                  aria-label="Previous"
                >
                  <svg
                    className={`w-6 h-6 ${isRTL ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  className={`swiper-button-next-custom absolute top-1/2 -translate-y-1/2 z-10 ${
                    isRTL ? "left-0" : "right-0"
                  } translate-x-4 md:translate-x-6 bg-white shadow-xl rounded-full w-12 h-12 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200 group`}
                  aria-label="Next"
                >
                  <svg
                    className={`w-6 h-6 ${isRTL ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </>
            )}
        </div>
      </div>
    </section>
  );
}
