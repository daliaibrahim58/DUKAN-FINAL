// components/categories/CategoryCard.tsx
"use client"

import { Link } from "@/i18n/routing"
import Image from "next/image"

interface CategoryCardProps {
  title: string
  imageUrl: string
  slug:string
}

export function CategoryCard({ 
  title, 
  imageUrl,
  slug
}: CategoryCardProps) {
  return (
    <div className="group flex flex-col items-center min-w-0">
      {/* Category Image Container */}
      <Link 
        href={`/category/${slug}`}
        className="relative w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-blue-200 flex-shrink-0"
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-contain p-1.5 sm:p-2 group-hover:scale-110 transition-transform duration-300"
          sizes="(max-width: 480px) 64px, (max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 112px, 128px"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </Link>
      
      {/* Category Title */}
      <div className="mt-2 sm:mt-3 w-full text-center px-1">
        <h3 className="text-xs xs:text-sm sm:text-sm md:text-base font-medium text-gray-700 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2 leading-tight">
          {title}
        </h3>
      </div>
    </div>
  )
}