"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const products = [
    {    id: 1,    image: "/banners/new-banner-1.jpeg",  },
    {    id: 2,    image: "/banners/new-banner-2.png",  },
    {    id: 3,    image: "/banners/new-banner-3.png",  },
    {    id: 4,    image: "/banners/new-banner-4.png",  },

]

export default function EnhancedHomeSlider() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="relative bg-transparent w-full h-full rounded-2xl overflow-hidden shadow-lg">
      {/* Swiper container with responsive height */}
      <div className="relative bg-transparent w-full h-full min-h-[300px] sm:min-h-[350px] lg:min-h-[450px] xl:min-h-[500px]">
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Navigation, Autoplay]}
          spaceBetween={0}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          slidesPerView={1}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet custom-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active custom-bullet-active",
          }}
          navigation={false}
          className="w-full h-full rounded-2xl bg-transparent"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="relative w-full h-full bg-transparent">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt="Slider image"
                  fill
                  className="object-fit rounded-2xl bg-transparent"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 60vw"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Enhanced Custom Navigation arrows - Hidden on mobile */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="group hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 
                     bg-white/20 backdrop-blur-md border border-white/30
                     hover:bg-white/90 hover:border-white/50
                     text-white hover:text-gray-800 
                     p-3 rounded-full 
                     transition-all duration-500 ease-out
                     z-10 shadow-lg hover:shadow-2xl
                     transform hover:scale-125 active:scale-110
                     hover:-translate-x-1
                     items-center justify-center
                     before:absolute before:inset-0 before:rounded-full
                     before:bg-gradient-to-r before:from-blue-400/20 before:to-purple-400/20
                     before:opacity-0 hover:before:opacity-100
                     before:transition-opacity before:duration-500
                     after:absolute after:inset-0 after:rounded-full
                     after:shadow-[0_0_20px_rgba(59,130,246,0.5)]
                     after:opacity-0 hover:after:opacity-100
                     after:transition-opacity after:duration-500"
          aria-label="Previous slide"
        >
          <ChevronLeft 
            size={24} 
            className="relative z-10 transition-transform duration-300 group-hover:-translate-x-0.5" 
          />
        </button>

        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="group hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 
                     bg-white/20 backdrop-blur-md border border-white/30
                     hover:bg-white/90 hover:border-white/50
                     text-white hover:text-gray-800 
                     p-3 rounded-full 
                     transition-all duration-500 ease-out
                     z-10 shadow-lg hover:shadow-2xl
                     transform hover:scale-125 active:scale-110
                     hover:translate-x-1
                     items-center justify-center
                     before:absolute before:inset-0 before:rounded-full
                     before:bg-gradient-to-r before:from-purple-400/20 before:to-pink-400/20
                     before:opacity-0 hover:before:opacity-100
                     before:transition-opacity before:duration-500
                     after:absolute after:inset-0 after:rounded-full
                     after:shadow-[0_0_20px_rgba(168,85,247,0.5)]
                     after:opacity-0 hover:after:opacity-100
                     after:transition-opacity after:duration-500"
          aria-label="Next slide"
        >
          <ChevronRight 
            size={24} 
            className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5" 
          />
        </button>

        {/* Enhanced Mobile Touch Indicators */}
        <div className="sm:hidden absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          <div className="w-8 h-1 bg-white/40 rounded-full animate-pulse"></div>
          <div className="w-8 h-1 bg-white/60 rounded-full animate-pulse delay-100"></div>
          <div className="w-8 h-1 bg-white/40 rounded-full animate-pulse delay-200"></div>
        </div>
      </div>

      {/* Enhanced Custom styles for pagination bullets */}

    </div>
  );
}
