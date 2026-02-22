// ProductInfo.tsx
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/shared/button";
import { useLocale } from "next-intl";
import { Star, Shield, Truck, CreditCard } from "lucide-react";

export function ProductInfo({
  title,
  price,
  description,
  inStock,
}: {
  title: string;
  price: number;
  description: string;
  inStock: boolean;
}) {
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <motion.div
      className="w-[30%] space-y-6 text-gray-700"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-blue-950">{title}</h1>
        <div className="flex items-center gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                className={`${
                  i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-500">
            (24 {isRTL ? "مراجعات" : "reviews"})
          </span>
        </div>
      </div>

      <motion.p
        className="text-2xl font-semibold text-blue-900"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        EGP {price.toFixed(2)}
      </motion.p>

      <p className="text-gray-600 leading-relaxed">{description}</p>

      <motion.div
        className={`flex items-center gap-2 p-3 rounded-lg ${
          inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
        }`}
        initial={{ x: -10 }}
        animate={{ x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div
          className={`w-3 h-3 rounded-full ${
            inStock ? "bg-green-500" : "bg-red-500"
          }`}
        />
        <p className="text-sm font-medium">
          {inStock
            ? isRTL
              ? "متوفر في المخزون"
              : "In Stock"
            : isRTL
            ? "غير متوفر"
            : "Out of Stock"}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          className="bg-black hover:bg-gray-800 text-white w-full md:w-1/2 py-6 text-lg shadow-lg hover:shadow-black/20 transition-all"
          disabled={!inStock}
        >
          {isRTL ? "أضف إلى السلة" : "Add to Cart"}
        </Button>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Truck size={18} className="text-blue-900" />
          <span>{isRTL ? "شحن مجاني" : "Free shipping"}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Shield size={18} className="text-blue-900" />
          <span>{isRTL ? "ضمان لمدة سنتين" : "2-year warranty"}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <CreditCard size={18} className="text-blue-900" />
          <span>{isRTL ? "دفع آمن" : "Secure payment"}</span>
        </div>
      </div>
    </motion.div>
  );
}
