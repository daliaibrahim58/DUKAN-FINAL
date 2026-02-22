'use client';
import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { useGetProductsByCategoryQuery } from '@/redux/features/categoryApi';
import { useLocale } from 'next-intl';
import { ProductCard } from '@/components/products/ProductCard';
import 'swiper/css';
import 'swiper/css/navigation';

interface GridSliderProps {
  categoryId: string;
}

export default function GridSlider({ categoryId }: GridSliderProps) {
  const locale = useLocale();
  const isRTL = locale === 'ar';
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const { data, isLoading } = useGetProductsByCategoryQuery({
    categoryId,
    page: 1,
    limit: 12,
    sortBy: 'featured',
    locale: locale,
  });

  const products = data?.data?.products || [];

  if (isLoading) {
    return (
      <div className="relative py-10 containeres">
        <div className="relative overflow-hidden rounded-lg h-[300px] flex items-center justify-center">
          <p className="text-gray-500">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="relative containers mx-auto py-8" dir={isRTL ? 'rtl' : 'ltr'}>
      <button
        ref={prevRef}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/40 text-white p-3 rounded-full hover:bg-black/60 transition"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={24}
        onBeforeInit={(swiper:any)=>{
          if (typeof swiper.params.navigation !== 'boolean') {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {products.map((product, index) => (
          <SwiperSlide key={product.id}>
            <ProductCard 
              product={product} 
              priority={index === 0}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        ref={nextRef}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/40 text-white p-3 rounded-full hover:bg-black/60 transition"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
}
