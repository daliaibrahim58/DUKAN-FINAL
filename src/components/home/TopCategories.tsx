// components/categories/TopCategories.tsx
"use client"

import { useLocale } from "next-intl"
import { CategoryCard } from "./CategoryCard"
import { useGetAllCategoriesQuery } from "@/redux/features/categoryApi"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { useRef } from 'react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { ChevronLeft, ChevronRight } from "lucide-react"

export function TopCategories() {
  const locale = useLocale()
  const swiperRef = useRef<SwiperType | null>(null);
  const { data, isLoading } = useGetAllCategoriesQuery()

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8 sm:py-12">
        <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-1 h-6 sm:h-8 bg-blue-600 rounded-full"></div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              {locale === "ar" ? "التصنيفات المميزة" : "Featured Categories"}
            </h2>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="p-1.5 sm:p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200 shadow-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} className="sm:w-5 sm:h-5 text-gray-600" />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="p-1.5 sm:p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200 shadow-sm"
              aria-label="Next slide"
            >
              <ChevronRight size={16} className="sm:w-5 sm:h-5 text-gray-600" />
            </button>
          </div>
        </div>
        <p className="text-sm sm:text-base text-gray-600 mt-2 ml-3 sm:ml-4">
          {locale === "ar" ? "اكتشف أفضل المنتجات في كل فئة" : "Discover the best products in every category"}
        </p>
      </div>
      
      {/* Categories Swiper */}
      <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
        <div className="px-4 sm:px-6 lg:px-8">
          <Swiper
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper
            }}
            modules={[Navigation, Pagination]}
            spaceBetween={12}
            slidesPerView={2.5}
            breakpoints={{
              320: {
                slidesPerView: 2.5,
                spaceBetween: 12,
              },
              480: {
                slidesPerView: 3.5,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 4.5,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 5.5,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 6.5,
                spaceBetween: 24,
              },
              1280: {
                slidesPerView: 7.5,
                spaceBetween: 24,
              },
              1536: {
                slidesPerView: 8.5,
                spaceBetween: 24,
              },
            }}
            loop={data?.data?.categories && data.data.categories.length > 8}
            className="!overflow-visible"
            grabCursor={true}
            speed={600}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
          >
            {data?.data?.categories?.map((category, index) => (
              <SwiperSlide key={index} className="!w-auto">
                <CategoryCard
                  title={category.name}
                  imageUrl={category.image}
                  slug={category.slug}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  )
}