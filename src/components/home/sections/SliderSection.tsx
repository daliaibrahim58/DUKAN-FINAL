"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { HomeSection, SliderConfig } from "@/types/home-sections";
import { Link } from "@/i18n/routing";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface SliderSectionProps {
  section: HomeSection;
  locale: string;
}

export function SliderSection({ section, locale }: SliderSectionProps) {
  const config = section.config as SliderConfig;

  if (!section.items || section.items.length === 0) {
    return null;
  }

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: config.height || "400px" }}
    >
      {/* Swiper Container */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={section.items.length > 1}
        autoplay={
          config.autoplay
            ? {
                delay: config.interval || 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        navigation={config.showArrows && section.items.length > 1}
        pagination={
          config.showDots && section.items.length > 1
            ? {
                clickable: true,
                bulletClass:
                  "swiper-pagination-bullet !bg-white !bg-opacity-50 !w-3 !h-3",
                bulletActiveClass:
                  "swiper-pagination-bullet-active !bg-white !opacity-100",
              }
            : false
        }
        className="w-full h-full"
      >
        {section.items.map((item, index) => (
          <SwiperSlide key={item.id}>
            <Link href={item.linkUrl || "#"} className="block w-full h-full">
              <Image
                src={item.imageUrl}
                alt={item.altText || item.title || `Slide ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />

              {/* Overlay Content */}
              {(item.title || item.description) && (
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <div className="text-center text-white px-4">
                    {item.title && (
                      <h2 className="text-2xl md:text-4xl font-bold mb-2">
                        {item.title}
                      </h2>
                    )}
                    {item.description && (
                      <p className="text-lg md:text-xl">{item.description}</p>
                    )}
                  </div>
                </div>
              )}
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Section Title and Link */}
      {(section.title || section.linkUrl) && (
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
          <div>
            {section.title && (
              <h2 className="text-white text-xl md:text-2xl font-bold drop-shadow-lg">
                {section.title}
              </h2>
            )}
            {section.subtitle && (
              <p className="text-white text-sm md:text-base drop-shadow-lg">
                {section.subtitle}
              </p>
            )}
          </div>
          {section.linkUrl && (
            <Link
              href={section.linkUrl}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              {section.linkText ||
                (locale === "ar" ? "عرض المزيد" : "View More")}
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
