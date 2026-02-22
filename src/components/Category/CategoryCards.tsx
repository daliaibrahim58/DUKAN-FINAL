'use client';
import React from 'react';
import { ICategory } from '@/types/category';
import { Link } from '@/i18n/routing';
import Image from 'next/image';

interface CategoryCardsProps {
  categories: ICategory[];
  locale: string;
}

export function CategoryCards({ categories, locale }: CategoryCardsProps) {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {categories.map((category) => (
        <Link
          key={category._id}
          href={`/category/${category.slug}`}
          className="group block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
        >
          <div className="relative h-48 w-full">
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors">
              {category.name}
            </h3>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {category.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
