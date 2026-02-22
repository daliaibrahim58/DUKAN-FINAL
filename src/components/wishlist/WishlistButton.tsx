"use client"

import React from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/hooks/use-wishlist';
import { WishlistItem } from '@/redux/features/wishlist/wishlistSlice';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface WishlistButtonProps {
  product: Omit<WishlistItem, 'addedAt'>;
  size?: 'sm' | 'lg' | 'default';
  variant?: 'default' | 'ghost' | 'outline';
  className?: string;
  showText?: boolean;
  iconOnly?: boolean;
}

export const WishlistButton: React.FC<WishlistButtonProps> = ({
  product,
  size = 'default',
  variant = 'ghost',
  className,
  showText = false,
  iconOnly = false,
}) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.productId, product.variantId);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const sizeClasses = {
    sm: 'h-8 w-8',
    default: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    default: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  if (iconOnly) {
    return (
      <motion.button
        onClick={handleToggle}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'absolute top-2 right-2 z-10 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-200',
          sizeClasses[size],
          isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-400',
          className
        )}
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart
          className={cn(
            iconSizes[size],
            'transition-all duration-200',
            isWishlisted ? 'fill-current' : ''
          )}
        />
      </motion.button>
    );
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleToggle}
      className={cn(
        'transition-all duration-200 group',
        isWishlisted
          ? 'text-red-500 hover:text-red-600'
          : 'text-gray-500 hover:text-red-400',
        className
      )}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2"
      >
        <Heart
          className={cn(
            iconSizes[size],
            'transition-all duration-200 group-hover:scale-110',
            isWishlisted ? 'fill-current' : ''
          )}
        />
        {showText && (
          <span className="text-sm font-medium">
            {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
          </span>
        )}
      </motion.div>
    </Button>
  );
};

export default WishlistButton;
