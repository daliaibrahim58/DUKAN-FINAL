"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useGetAllCategoriesQuery } from "@/redux/features/categoryApi";
import { useLocale } from "next-intl";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroGrid() {
  const locale = useLocale();
  const isRTL = locale === "ar";

  const { data: categoriesData, isLoading: categoriesLoading } =
    useGetAllCategoriesQuery();
  const categories = categoriesData?.data?.categories || [];
  return (
    <section className="">
      <style jsx global>{`
        .category-swiper .swiper-button-next,
        .category-swiper .swiper-button-prev {
          color: #374151;
          background: white;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .category-swiper .swiper-button-next:hover,
        .category-swiper .swiper-button-prev:hover {
          background: #f3f4f6;
          transform: scale(1.1);
        }

        .category-swiper .swiper-button-next:after,
        .category-swiper .swiper-button-prev:after {
          font-size: 16px;
          font-weight: bold;
        }

        .category-swiper .swiper-pagination-bullet {
          background: #d1d5db;
          opacity: 1;
        }

        .category-swiper .swiper-pagination-bullet-active {
          background: #374151;
        }

        .category-swiper .swiper-pagination {
          position: relative;
          margin-top: 2rem;
        }

        @media (max-width: 640px) {
          .category-swiper .swiper-button-next,
          .category-swiper .swiper-button-prev {
            display: none;
          }
        }
      `}</style>
      <div className="container mx-auto px-4">
        <div className="mb-2  overflow-hidden">
          <Image
            src="/Hero/Banner1.png"
            width={1000}
            height={500}
            alt="بنك مصر"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* ================= MOBILE SWIPER ================= */}
        <div className="lg:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={12}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            className="!pb-8"
          >
            <SwiperSlide>
              <Image
                src="/Hero/sale2.jpg"
                alt="خصم الأثاث"
                width={600}
                height={400}
                className="w-full h-[220px] rounded-lg"
                priority
              />
            </SwiperSlide>

            <SwiperSlide>
              <Image
                src="/Hero/sale1.jpg"
                alt="عروض التوفير"
                width={600}
                height={400}
                className="w-full h-[220px] rounded-lg"
                priority
              />
            </SwiperSlide>

            <SwiperSlide>
              <Image
                src="/Hero/Main.jpg"
                alt="خصم الأثاث"
                width={600}
                height={400}
                className="w-full h-[220px] rounded-lg"
                priority
              />
            </SwiperSlide>
          </Swiper>
        </div>

        {/* ================= DESKTOP GRID ================= */}
        <div className="hidden lg:grid grid-cols-4 gap-1 h-[413px]">
          <div className="flex flex-col gap-1 h-full">
            <div className="bg-[#f5f5f5] overflow-hidden flex-1 relative">
              <Image
                src="/Hero/sale2.jpg"
                width={500}
                height={300}
                alt="خصم الأثاث"
                className="w-full h-full "
                priority
              />
            </div>

            <div className="bg-[#f5f5f5] overflow-hidden flex-1 relative">
              <Image
                src="/Hero/sale1.jpg"
                width={500}
                height={300}
                alt="عروض التوفير"
                className="w-full h-full "
                priority
              />
            </div>
          </div>

          <div className="col-span-3 h-full relative">
            <Image
              src="/Hero/Main.jpg"
              width={1200}
              height={500}
              alt="خصم الأثاث"
              className="w-full h-full "
              priority
            />
          </div>
        </div>

        <div className="mt-8 md:mt-20 p-5">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={8} // مسافة بين الصور
            slidesPerView={2.5} // عدد الصور على الموبايل
            navigation
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2.6,
                spaceBetween: 7,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 12,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 16,
              },
              1280: {
                slidesPerView: 6,
                spaceBetween: 20,
              },
            }}
            className="category-swiper"
          >
            {categories.length > 0
              ? categories.map((category) => (
                  <SwiperSlide key={category._id}>
                    <div className="flex flex-col items-center text-center px-1">
                      <div className="w-28 h-28 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer relative">
                        <Image
                          src={category.image || "/placeholder.svg"}
                          width={90}
                          height={90}
                          alt={category.name}
                          className="object-contain rounded-full"
                          unoptimized
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))
              : !categoriesLoading && (
                  <div className="text-center text-gray-500 py-8">
                    {isRTL ? "لا توجد فئات متاحة" : "No categories available"}
                  </div>
                )}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
