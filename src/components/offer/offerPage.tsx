"use client";

import { useRef, useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { useGetAllProductsQuery } from "@/redux/features/productApi";
import { useLocale } from "next-intl";
import { Product } from "@/types/product";
import { ProductCard } from "@/components/products/ProductCard";
import { getFinalDiscount } from "@/utils/getProductOffers";

export default function ProductSlider() {
  const locale = useLocale();
  const isRTL = locale === "ar";

  const [current, setCurrent] = useState(0);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const { data, isLoading, error } = useGetAllProductsQuery({
    limit: 50,
    locale,
  });

  const products: Product[] = data?.data?.products || [];

  // ✅ المنتجات اللي عندها Offer فعلي (أقوى من خصم المنتج)
  const productsWithAppliedOffer = useMemo(() => {
    return products.filter((product) => {
      const discountData = getFinalDiscount(product);

      // يظهر فقط لو الـ Offer هو الخصم المختار
      return discountData.appliedOffer !== null;
    });
  }, [products]);

  // 🔄 Loading
  if (isLoading) {
    return (
      <section className="relative containers mx-auto py-8">
        <div className="text-center text-gray-500">
          {isRTL ? "جاري التحميل..." : "Loading..."}
        </div>
      </section>
    );
  }

  // ❌ لا يوجد منتجات بعروض
  if (error || !productsWithAppliedOffer.length) {
    return (
      <section className="relative containers mx-auto py-8">
        <div className="text-center text-gray-500">
          {isRTL ? "لا توجد عروض متاحة حالياً" : "No offers available"}
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative containers mx-auto py-8"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Next button */}
      <button
        ref={nextRef}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gray-400/70 hover:bg-gray-600 text-white p-3 rounded-md"
      >
        <ChevronLeft size={22} />
      </button>

      <Swiper
        modules={[Navigation]}
        spaceBetween={16}
        onSlideChange={(swiper) => setCurrent(swiper.activeIndex)}
        onBeforeInit={(swiper: any) => {
          if (typeof swiper.params.navigation !== "boolean") {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 6 },
        }}
        dir={isRTL ? "rtl" : "ltr"}
      >
        {productsWithAppliedOffer.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Prev button */}
      <button
        ref={prevRef}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gray-400/70 hover:bg-gray-600 text-white p-3 rounded-md"
      >
        <ChevronRight size={22} />
      </button>
    </section>
  );
}
