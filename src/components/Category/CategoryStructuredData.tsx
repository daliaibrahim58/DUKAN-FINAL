import React from 'react';
import { ICategory } from '@/types/category';

interface CategoryStructuredDataProps {
  category: ICategory;
  locale: string;
}

export function CategoryStructuredData({ category, locale }: CategoryStructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": category.name,
    "description": category.description,
    "url": `${process.env.NEXT_PUBLIC_URL}/${locale}/category/${category.slug}`,
    "image": category.image,
    "inLanguage": locale === 'ar' ? 'ar' : 'en',
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": locale === 'ar' ? 'الرئيسية' : 'Home',
          "item": process.env.NEXT_PUBLIC_URL
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": category.name,
          "item": `${process.env.NEXT_PUBLIC_URL}/${locale}/category/${category.slug}`
        }
      ]
    },
    "mainEntity": {
      "@type": "ItemList",
      "name": category.name,
      "description": category.description
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData, null, 2)
      }}
    />
  );
}
