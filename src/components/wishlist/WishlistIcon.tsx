"use client"

import React from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/hooks/use-wishlist';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface WishlistIconProps {
  className?: string;
  size?: 'sm' | 'default' | 'lg';
  showCount?: boolean;
  onClick?: () => void;
}

export const WishlistIcon: React.FC<WishlistIconProps> = ({
  className,
  size = 'default',
  showCount = true,
  onClick,
}) => {
  const { totalItems } = useWishlist();

  const sizeClasses = {
    sm: 'h-4 w-4',
    default: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const iconSize = sizeClasses[size];

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className={cn(
        'relative p-2 hover:bg-gray-100 transition-colors duration-200',
        className
      )}
      aria-label={`Wishlist (${totalItems} items)`}
    >
      <Heart className={cn(iconSize, 'text-gray-700 hover:text-red-500 transition-colors')} />
      
      {showCount && totalItems > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          key={totalItems} // This will trigger animation when count changes
          className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold"
        >
          {totalItems > 99 ? '99+' : totalItems}
        </motion.div>
      )}
    </Button>
  );
};

export default WishlistIcon;
