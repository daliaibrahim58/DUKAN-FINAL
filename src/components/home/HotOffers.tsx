// components/offers/DailyEssentials.tsx
"use client"

import { useLocale } from "next-intl"
import { OfferCard } from "./OfferCard"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "../shared/button"
import { Link } from "@/i18n/routing"

export function HotOffers() {
  const locale = useLocale()
  
  const essentials = [
    {
      title: locale === "ar" ? "خضروات طازجة" : "Fresh Vegetables",
      discount: "UP TO 50% OFF",
      imageUrl: "/flocally-assets/makeup.jpg"
    },
    {
      title: locale === "ar" ? "فواكه موسمية" : "Seasonal Fruits",
      discount: "UP TO 40% OFF",
      imageUrl: "/flocally-assets/makeup.jpg"
    },
    {
      title: locale === "ar" ? "فراولة حلوة" : "Sweet Strawberries",
      discount: "UP TO 30% OFF",
      imageUrl: "/flocally-assets/makeup.jpg"
    },
    {
      title: locale === "ar" ? "مانجو طازج" : "Fresh Mango",
      discount: "UP TO 35% OFF",
      imageUrl: "/flocally-assets/makeup.jpg"
    },
    {
      title: locale === "ar" ? "كرز أحمر" : "Red Cherries",
      discount: "UP TO 45% OFF",
      imageUrl: "/flocally-assets/makeup.jpg"
    }
  ]

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-blue-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-800">
              {locale === "ar" ? "العروض الساخنة" : "Hot Offers"}
            </h2>
          </div>
          
          {/* View All Link */}
           <Link  
            href="/products" 
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "flex items-center gap-2 text-blue-600 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-colors duration-200"
            )}
          >
            {locale === "ar" ? "عرض الكل" : "View All"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <p className="text-gray-600 mt-2 ml-4">
          {locale === "ar" ? "أفضل العروض والخصومات اليومية" : "Best daily deals and discounts"}
        </p>
      </div>
      
      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
        {essentials.map((item, index) => (
          <OfferCard
            key={index}
            title={item.title}
            discount={item.discount}
            imageUrl={item.imageUrl}
            locale={locale}
          />
        ))}
      </div>
    </div>
  )
}