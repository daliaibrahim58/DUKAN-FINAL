"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/shared/button";

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
}

const products: Product[] = [
  {
    id: 1,
    title: "Polo with Contrast Trims",
    image: "/flocally-assets/dualsense-controller.png",
    price: 212,
    originalPrice: 242,
    rating: 4.0,
  },
  {
    id: 2,
    title: "Gradient Graphic T-shirt",
    image: "/flocally-assets/dualsense-controller.png",
    price: 145,
    rating: 3.5,
  },
  {
    id: 3,
    title: "Polo with Tipping Details",
    image: "/flocally-assets/dualsense-controller.png",
    price: 180,
    rating: 4.5,
  },
  {
    id: 4,
    title: "Striped Jacket",
    image: "/flocally-assets/dualsense-controller.png",
    price: 120,
    originalPrice: 160,
    rating: 5.0,
  },
];

export function RelatedProducts() {
  return (
    <section className="mt-12 mx-auto w-[78%]">
      <h2 className="text-xl font-bold text-blue-950 mb-6 text-center">
        You might also like
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            className="bg-white border rounded-xl p-3 shadow-sm hover:shadow-md transition"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="relative w-full h-44 rounded-lg overflow-hidden mb-3">
              <Image src={product.image} alt={product.title} fill />
            </div>
            <h3 className="text-sm font-semibold text-blue-900 mb-1">
              {product.title}
            </h3>
            <div className="flex items-center text-yellow-500 text-xs mb-1">
              {Array.from({ length: Math.floor(product.rating) }).map(
                (_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-yellow-500" />
                )
              )}
              <span className="text-gray-600 ml-1">{product.rating}/5</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-blue-900 font-bold">
                EGP {product.price}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-gray-400 line-through">
                    EGP {product.originalPrice}
                  </span>
                  <span className="text-pink-600 text-xs bg-pink-100 px-2 py-0.5 rounded-full">
                    -
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )}
                    %
                  </span>
                </>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="mt-3 text-blue-900 w-full"
            >
              View
            </Button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
