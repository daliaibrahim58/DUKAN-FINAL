'use client';

import React, { useMemo, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, X, Package, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useWishlist } from '@/hooks/use-wishlist';
import { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

interface WishlistPageProps {
  className?: string;
}

const WishlistItem = React.memo(
  ({
    item,
    isRTL,
    handleRemoveItem,
    handleAddToCart,
    localizedLink,
  }: {
    item: any;
    isRTL: boolean;
    handleRemoveItem: (productId: string, variantId?: string) => void;
    handleAddToCart: (productId: string, variantId?: string) => void;
    localizedLink: (path: string) => string;
  }) => {
    return (
      <motion.div
        key={`${item.productId}-${item.variantId || 'default'}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          x: isRTL ? 100 : -100,
          transition: { duration: 0.3 },
        }}
        layout="position"
      >
        <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
          <CardContent className="p-0">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                loading="lazy"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleRemoveItem(item.productId, item.variantId)}
                className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm hover:shadow-md transition-all duration-200 text-red-500 hover:text-red-600"
              >
                <X className="h-4 w-4" />
              </motion.button>

              {item.comparePrice && item.comparePrice > item.price && (
                <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                  {Math.round(
                    ((item.comparePrice - item.price) / item.comparePrice) * 100
                  )}
                  %{isRTL ? ' خصم' : ' OFF'}
                </div>
              )}
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-950 transition-colors">
                {item.name}
              </h3>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg font-bold text-blue-950">
                  {item.price.toFixed(2)} {isRTL ? 'ج.م' : 'EGP'}
                </span>
                {item.comparePrice && item.comparePrice > item.price && (
                  <span className="text-sm text-gray-500 line-through">
                    {item.comparePrice.toFixed(2)} {isRTL ? 'ج.م' : 'EGP'}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 mb-3">
                {isRTL ? 'أضيف في' : 'Added on'}{' '}
                {new Date(item.addedAt).toLocaleDateString()}
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={() =>
                    handleAddToCart(item.productId, item.variantId)
                  }
                  className="flex-1 bg-[rgb(249,130,47)] hover:bg-[rgb(240,110,30)] text-white"
                  size="sm"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {isRTL ? 'أضف للسلة' : 'Add to Cart'}
                </Button>
                <Link href={localizedLink(`/products/${item.slug}`)}>
                  <Button variant="outline" size="sm">
                    {isRTL ? 'عرض' : 'View'}
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }
);

export const WishlistPage: React.FC<WishlistPageProps> = ({ className }) => {
  const locale = useLocale() as Locale;
  const isRTL = locale === 'ar';
  const {
    items,
    totalItems,
    removeFromWishlist,
    moveFromWishlistToCart,
    clearAllWishlist,
  } = useWishlist();

  const localizedLink = useCallback(
    (path: string) => `/${locale}${path}`,
    [locale]
  );

  const handleAddToCart = useCallback(
    (productId: string, variantId?: string) => {
      moveFromWishlistToCart(productId, variantId, 1);
    },
    [moveFromWishlistToCart]
  );

  const handleRemoveItem = useCallback(
    (productId: string, variantId?: string) => {
      removeFromWishlist(productId, variantId);
    },
    [removeFromWishlist]
  );

  const containerVariants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    }),
    []
  );

  if (items.length === 0) {
    return (
      <div className={cn('container mx-auto px-4 py-12', className)}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mb-8">
            <Heart className="h-24 w-24 mx-auto text-gray-300 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {isRTL ? 'قائمة الأمنيات فارغة' : 'Your Wishlist is Empty'}
            </h1>
            <p className="text-gray-600">
              {isRTL
                ? 'ابدأ بإضافة المنتجات التي تحبها إلى قائمة الأمنيات'
                : 'Start adding products you love to your wishlist'}
            </p>
          </div>
          <Link href={localizedLink('/products')}>
            <Button
              size="lg"
              className="bg-[rgb(249,130,47)] hover:bg-[rgb(240,110,30)]"
            >
              <Package className="h-5 w-5 mr-2" />
              {isRTL ? 'تسوق الآن' : 'Shop Now'}
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={cn('container mx-auto px-4 py-8', className)}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-4">
          <Link href={localizedLink('/products')}>
            <Button variant="ghost" size="sm" className="group">
              <ArrowLeft
                className={cn(
                  'h-4 w-4 group-hover:-translate-x-1 transition-transform',
                  isRTL && 'rotate-180'
                )}
              />
              {isRTL ? 'العودة للتسوق' : 'Back to Shopping'}
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isRTL ? 'قائمة الأمنيات' : 'My Wishlist'}
            </h1>
            <p className="text-gray-600">
              {totalItems}{' '}
              {isRTL ? 'منتج' : totalItems === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>

        {totalItems > 0 && (
          <Button
            variant="outline"
            onClick={clearAllWishlist}
            className="text-red-600 border-red-200 hover:bg-red-50"
          >
            <X className="h-4 w-4 mr-2" />
            {isRTL ? 'مسح الكل' : 'Clear All'}
          </Button>
        )}
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence>
          {items.map((item) => (
            <WishlistItem
              key={`${item.productId}-${item.variantId || 'default'}`}
              item={item}
              isRTL={isRTL}
              handleRemoveItem={handleRemoveItem}
              handleAddToCart={handleAddToCart}
              localizedLink={localizedLink}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center mt-12"
      >
        <Link href={localizedLink('/products')}>
          <Button size="lg" variant="outline" className="group">
            <Package className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform" />
            {isRTL ? 'متابعة التسوق' : 'Continue Shopping'}
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default WishlistPage;
