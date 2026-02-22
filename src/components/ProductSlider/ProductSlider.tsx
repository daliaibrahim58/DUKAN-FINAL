"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import Image from "next/image";
import { useGetAllProductsQuery } from "@/redux/features/productApi";
import { useLocale } from "next-intl";
import { Product } from "@/types/product";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { getFinalDiscount } from "@/utils/getProductOffers";

export default function ProductSlider() {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [current, setCurrent] = useState(0);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const { data, isLoading, error } = useGetAllProductsQuery({
    page: 1,
    limit: 7,
    locale: locale,
  });

  const products: Product[] = data?.data?.products || [];

  if (isLoading) {
    return (
      <section className="relative containers mx-auto py-8">
        <div className="text-center text-gray-500">
          {isRTL ? "جاري التحميل..." : "Loading..."}
        </div>
      </section>
    );
  }

  if (error || !products.length) {
    return (
      <section className="relative containers mx-auto py-8">
        <div className="text-center text-gray-500">
          {isRTL ? "لا توجد منتجات متاحة" : "No products available"}
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative containers mx-auto py-8"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Previous button */}
      <button
        ref={prevRef}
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
        {products.map((product) => {
          // Use discount hook
          const {
            appliedOffer,
            discountValue,
            discountPercentage,
            finalPrice,
          } = getFinalDiscount(product);
          // === Use discount hook ===
          // Handle loading offer

          const hasVariants =
            product?.variants?.hasVariants &&
            product?.variants?.variantsList?.length > 0;
          const firstVariant = hasVariants
            ? product?.variants?.variantsList[0]
            : null;

          const comparePrice = product?.pricing?.comparePrice || 0;

          const displaySku = firstVariant
            ? firstVariant.sku
            : product?.sku || "";

          const productName =
            typeof product.name === "string"
              ? product.name
              : isRTL
              ? product.name.ar
              : product.name.en;

          const imageUrl =
            Array.isArray(product.images) && product.images.length > 0
              ? typeof product.images[0] === "string"
                ? product.images[0]
                : product.images[0].url
              : "/placeholder.svg";

          return (
            <SwiperSlide key={product.id}>
              <div className="bg-white rounded-lg shadow-sm border p-3 relative">
                {/* Discount Badge */}
                {discountValue > 0 && (
                  <motion.div
                    initial={{ scale: 0, rotate: -12 }}
                    animate={{ scale: 1, rotate: -12 }}
                    className={`absolute top-3 ${
                      isRTL ? "left-3" : "right-3"
                    } pointer-events-auto`}
                  >
                    <Badge
                      className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold px-3 py-1.5 text-sm shadow-lg border-2 border-white/20 backdrop-blur-sm transform rotate-[-12deg] hover:rotate-[-8deg] transition-transform duration-200 flex items-center"
                      aria-label={`-${discountPercentage}%`}
                    >
                      <Zap className="w-3 h-3 mr-1" />-{discountPercentage}%
                    </Badge>
                  </motion.div>
                )}

                <div className="relative w-full h-64 mb-3">
                  <Image
                    src={imageUrl}
                    alt={productName}
                    fill
                    className="object-contain"
                  />
                </div>

                <div className={`${isRTL ? "text-right" : "text-left"}`}>
                  <p className="text-sm text-gray-700 leading-snug line-clamp-2">
                    {productName}
                  </p>
                  {displaySku && (
                    <p className="text-xs text-gray-500 mt-1">{displaySku}</p>
                  )}
                  <div className="mt-2">
                    <p className="text-lg font-bold text-black">
                      {finalPrice.toLocaleString()}{" "}
                      <span className="text-sm">{isRTL ? "جنيه" : "EGP"}</span>
                    </p>
                    {comparePrice > finalPrice && (
                      <p className="text-sm text-gray-400 line-through">
                        {comparePrice.toLocaleString()} {isRTL ? "جنيه" : "EGP"}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Next button */}
      <button
        ref={nextRef}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gray-400/70 hover:bg-gray-600 text-white p-3 rounded-md"
      >
        <ChevronRight size={22} />
      </button>
    </section>
  );
}
