"use client";

import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { HomeSection, ImageGridConfig } from "@/types/home-sections";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";

interface ImageGridSectionProps {
  section: HomeSection;
  locale: string;
  isFirst?: boolean;
}

export function ImageGridSection({
  section,
  locale,
  isFirst,
}: ImageGridSectionProps) {
  const config = (section.config as ImageGridConfig) || {};

  if (!section.items || section.items.length === 0) return null;

  const itemCount = section.items.length;

  const gapValue = config.gap;
  const gap =
    typeof gapValue === "string"
      ? { sm: "gap-2", md: "gap-4", lg: "gap-6", xl: "gap-8" }[gapValue] ||
        "gap-4"
      : "gap-4";

  const getImageSize = (count: number) => {
    if (count === 2) return { width: 600, height: 300 };
    return { width: 420, height: 420 };
  };

  const getGridCols = (count: number) => {
    if (count === 2) return "sm:grid-cols-2 md:grid-cols-2";
    if (count === 4) return "sm:grid-cols-4 md:grid-cols-4";
    if (count === 6) return "sm:grid-cols-6 md:grid-cols-6";
    return "grid-cols-1";
  };

  const fixedHref = `${locale}/offers`;

  /* ================= SECTION HEADER ================= */
  const SectionHeader = () => (
    <>
      {(section.title || section.subtitle || section.linkUrl) && (
        <div className="text-center mb-10 flex flex-col items-center space-y-5 md:space-y-7">
          {section.title && (
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              {section.title}
            </h2>
          )}

          {section.subtitle && (
            <p className="text-gray-600 text-lg max-w-2xl">
              {section.subtitle}
            </p>
          )}

          {section.linkUrl && (
            <Link
              href={fixedHref}
              className="inline-block mt-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors mb-3"
            >
              {section.linkText ||
                (locale === "ar" ? "عرض المزيد" : "View More")}
            </Link>
          )}
        </div>
      )}
    </>
  );

  /* ================= FIRST SECTION (MARQUEE) ================= */
  if (isFirst) {
    return (
      <section className="w-full py-8 md:my-10">
        <div className="container mx-auto px-4">
          <SectionHeader />

          <div className="image-scroll relative overflow-hidden">
            <div className="image-scroll-content flex gap-7 md:gap-52">
              {section.items.map((item) => (
                <div
                  key={item.id}
                  className="group relative flex-shrink-0 w-[160px] sm:w-[220px] md:w-[340px] lg:w-[500px]"
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.altText || item.title || ""}
                    width={250}
                    height={150}
                    className="object-contain w-full h-auto group-hover:scale-105 transition-transform duration-300"
                    priority
                  />
                  <Link href={fixedHref} className="absolute inset-0 z-20" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          .image-scroll {
            overflow: hidden;
          }

          .image-scroll-content {
            display: flex;
            animation: scroll 7s linear infinite;
          }

          .image-scroll-content:hover {
            animation-play-state: paused;
          }

          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          @media (max-width: 768px) {
            .image-scroll-content {
              animation-duration: 3s;
            }
          }
        `}</style>
      </section>
    );
  }

  /* ================= SWIPER SECTION ================= */
  return (
    <section className="w-full py-4 sm:py-6 md:py-8">
      <div className="container mx-auto px-4">
        <SectionHeader />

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
          {section.items.map((item) => {
            const { width, height } = getImageSize(itemCount);

            return (
              <SwiperSlide key={item.id}>
                <div
                  className="group relative overflow-hidden rounded-lg shadow-md
                hover:shadow-lg transition-all duration-300
                flex items-center justify-center bg-white"
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.altText || item.title || ""}
                    width={width}
                    height={height}
                    className="w-full object-fill h-[160px] sm:h-[220px] md:h-[300px]
              bg-white
             transition-transform duration-300"
                  />

                  <Link href={fixedHref} className="absolute inset-0 z-20" />
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}
