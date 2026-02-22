// components/offers/OfferCard.tsx
"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "../shared/button"

interface OfferCardProps {
  title: string
  discount: string
  imageUrl: string
  locale: string
}

export function OfferCard({ 
  title, 
  discount, 
  imageUrl,
  locale 
}: OfferCardProps) {
  return (
    <div className="group flex flex-col rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-blue-200">
      {/* Product Image */}
      <div className="relative h-32 w-full bg-gray-50 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {/* Discount Badge */}
        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          {discount}
        </div>
      </div>
      
      {/* Product Info */}
      <div className="w-full p-3 bg-white text-center flex-1 flex flex-col justify-between">
        <h3 className="text-sm font-medium text-gray-800 mb-2 line-clamp-2">
          {title}
        </h3>
        
        {/* Shop Now Button */}
        <Link href={`/products?category=${title.toLowerCase()}`}>
          <Button className="w-full bg-blue-950 hover:bg-blue-900 text-white py-2 text-xs font-medium transition-colors duration-200">
            {locale === "ar" ? "تسوق الآن" : "Shop Now"}
          </Button>
        </Link>
      </div>
    </div>
  )
}