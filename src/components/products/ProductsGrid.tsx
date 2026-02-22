"use client";

import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { motion } from "framer-motion";

interface ProductsGridProps {
  products: Product[];
  locale: string;
}

export function ProductsGrid({ products, locale }: ProductsGridProps) {
  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6">
        {products.map((product, index) => (
          <motion.div
            key={product.id} // أفضل من index
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="group"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
