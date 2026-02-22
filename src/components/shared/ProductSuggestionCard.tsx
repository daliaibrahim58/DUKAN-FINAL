"use client";

import Image from "next/image";
import { Badge } from "@/components/shared/badge";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { getFinalDiscount } from "@/utils/getProductOffers";

interface ProductSuggestionCardProps {
  product: any;
  locale: string;
  isRTL: boolean;
  onClick: (product: any) => void;
}

export default function ProductSuggestionCard({
  product,
  locale,
  isRTL,
  onClick,
}: ProductSuggestionCardProps) {
  const { appliedOffer, discountValue, discountPercentage, finalPrice } =
    getFinalDiscount(product);

  const discountAriaLabel = `Discount ${discountPercentage}%`;

  return (
    <div
      onClick={() => onClick(product)}
      className="relative flex items-start gap-4  hover:bg-gray-50 cursor-pointer rounded-lg w-full"
    >
      {/* Product Image */}
      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name?.en || product.name?.ar || "Product"}
            width={64}
            height={64}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span>📦</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0 relative">
        <div className="text-xs font-medium text-gray-900 line-clamp-1">
          {typeof product.name === "string"
            ? product.name
            : product.name?.en || product.name?.ar || "Product"}
        </div>

        <div className="text-xs text-gray-500 truncate">
          {product.category?.name || ""}
        </div>

        {/* Prices */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm text-blue-600 font-semibold">
            EGP {finalPrice.toFixed(2)}
          </span>
          {discountValue > 0 && product.pricing?.comparePrice && (
            <span className="text-gray-400 line-through text-xs">
              EGP {product.pricing.comparePrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Discount & Offer Badges at end (absolute) */}
        <div
          className={`absolute flex flex-col gap-1.5 mt-2 -top-2 ${
            isRTL ? "left-0 " : "right-0 "
          }`}
        >
          {discountValue > 0 && (
            <motion.div
              initial={{ scale: 0, rotate: -8 }}
              animate={{ scale: 1, rotate: -8 }}
            >
              <Badge
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold px-2 py-0.5 text-xs shadow-md border border-white/20 backdrop-blur-sm transform rotate-[-8deg] hover:rotate-[-4deg] transition-transform duration-200 flex items-center gap-1"
                aria-label={discountAriaLabel}
              >
                <Zap className="w-3 h-3" />-{discountPercentage}%
              </Badge>
            </motion.div>
          )}

          {appliedOffer && discountValue > 0 && (
            <motion.div
              initial={{ scale: 0, rotate: -8 }}
              animate={{ scale: 1, rotate: -8 }}
            >
              <Badge
                className="bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-bold px-2 py-0.5 text-xs shadow-md border border-white/20 backdrop-blur-sm transform rotate-[-8deg] hover:rotate-[-4deg] transition-transform duration-200 flex items-center gap-1"
                aria-label={isRTL ? appliedOffer.name.ar : appliedOffer.name.en}
              >
                <Zap className="w-3 h-3" />
                {isRTL ? appliedOffer.name.ar : appliedOffer.name.en}
              </Badge>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
