'use client';
import React from 'react';
import Image from 'next/image';

interface PromotionalBannerProps {
  locale: string;
}

export function PromotionalBanner({ locale }: PromotionalBannerProps) {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-lg p-6 mb-8 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-white p-2 rounded-lg">
            <Image
              src="/icons/market.png"
              alt="Banque Misr"
              width={40}
              height={40}
              className="object-contain"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold">
              {locale === 'ar' ? 'قسط على 6 شهور' : 'Installment over 6 months'}
            </h3>
            <p className="text-sm opacity-90">
              {locale === 'ar' 
                ? 'مقدم فوائد مصاريف ادارية' 
                : 'No down payment, no interest, no administrative fees'
              }
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 opacity-80">
          <Image
            src="/placeholder.svg"
            alt="Product"
            width={30}
            height={30}
            className="rounded"
          />
          <Image
            src="/placeholder.svg"
            alt="Product"
            width={30}
            height={30}
            className="rounded"
          />
          <Image
            src="/placeholder.svg"
            alt="Product"
            width={30}
            height={30}
            className="rounded"
          />
        </div>
      </div>
    </div>
  );
}
