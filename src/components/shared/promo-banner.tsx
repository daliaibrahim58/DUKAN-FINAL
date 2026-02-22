"use client"

import Image from "next/image"
import { useLocale } from "next-intl"
import type { Locale } from "@/i18n/routing"
import { Facebook, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PromoBanner() {
  const locale = useLocale() as Locale

  return (
    <section className="py-12">
      <div className="container">
        <div className="relative overflow-hidden rounded-xl bg-white min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
          <Image
            src="/flocally-assets/men fashion.jpeg"
            alt={locale === "ar" ? "أزياء الرجال - العصرية. بلا حدود." : "Men's Fashion - Trend-forward. Limitless."}
            fill
            className="object-cfit object-left"
            priority
          />
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/30" />
          
          {/* Overlay content */}
          {/* <div
            className={`absolute inset-0 flex items-center justify-end p-8 md:p-12 ${
              locale === "ar" ? "md:justify-start" : ""
            }`}
          >
            <div className={`max-w-md ${locale === "ar" ? "text-right" : "text-left"}`}>
              <h2 className="text-4xl md:text-5xl font-bold text-lime-500 mb-2">
                {locale === "ar" ? "أزياء الرجال" : "MEN FASHION"}
              </h2>
              <p className="text-2xl md:text-3xl font-serif text-black mb-6">
                {locale === "ar" ? "العصرية. بلا حدود." : "Trend-forward. Limitless."}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-lime-500 text-white hover:bg-lime-600 transition-colors duration-300">
                  {locale === "ar" ? "تسوق الآن" : "Shop Now"}
                </Button>
                <Button size="lg" variant="outline" className="text-lime-500 border-lime-500 hover:bg-lime-50 bg-transparent transition-colors duration-300">
                  {locale === "ar" ? "اعرف أكثر" : "Learn More"}
                </Button>
              </div>
              <div className="mt-6">
                <p className="text-gray-600 text-sm">
                  {locale === "ar" ? "ينتهي العرض في 15 يوليو" : "Offer ends July 15"}
                </p>
              </div>
            </div>
          </div>           */}
        </div>
      </div>
    </section>
  )
}