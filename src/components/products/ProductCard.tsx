"use client";
import type React from "react";
import { memo, useState, useCallback } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Heart, ShoppingCart, Eye, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/types/product";
import { Link } from "@/i18n/routing";
import { useWishlist } from "@/hooks/use-wishlist";
import { getFinalDiscount } from "@/utils/getProductOffers";
import { useAppDispatch } from "@/redux/app/hooks";
import { addItemToCart } from "@/redux/features/cart/cartSlice";
import { toast } from "sonner";
import { AlertDialog, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import AddToCartDialog from "../alertDialogs/addToCart/addToCartDialog";
import { useOpenCartContext } from "@/context/open-cart-context";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
  onAddToCart?: (productId: string) => void;
  onAddToWishlist?: (productId: string) => void;
  onQuickView?: (productId: string) => void;
  showRating?: boolean;
  showQuickActions?: boolean;
}

export const ProductCard = memo<ProductCardProps>(
  ({
    product,
    priority = false,
    className = "",
    onAddToCart,
    onAddToWishlist,
    onQuickView,
    showQuickActions = true,
  }) => {
    const locale = useLocale();
    const isRTL = locale === "ar";
    const dispatch = useAppDispatch();
    const { isInWishlist, toggleWishlist } = useWishlist();

    const [isImageLoading, setIsImageLoading] = useState(true);
    const [imageError, setImageError] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isAddingToCart, setIsAddingToCart] = useState(false);
    // const [openAddToCartDialog, setOpenAddToCartDialog] = useState(false);
    const { setOpen } = useOpenCartContext();

    const productSlug = product?.slug ?? "";

    console.log("Card product: ", product);

    // Use discount hook
    const { appliedOffer, discountValue, discountPercentage, finalPrice } =
      getFinalDiscount(product);
    console.log("Prices ", discountValue, discountPercentage, finalPrice);
    // === Use discount hook ===

    // Use variant info if available
    const hasVariants =
      product?.variants?.hasVariants &&
      product?.variants?.variantsList?.length > 0;
    const firstVariant = hasVariants
      ? product?.variants?.variantsList[0]
      : null;

    const comparePrice =
      product.pricing?.comparePrice ?? product.comparePrice ?? 0;

    const displaySku = firstVariant ? firstVariant.sku : product?.sku || "";

    const productName = !product?.name
      ? "Product"
      : typeof product.name === "string"
        ? product.name
        : isRTL
          ? product.name.ar || product.name.en || "Product"
          : product.name?.en || product.name?.ar || "Product";

    const productDescription = !product?.description
      ? ""
      : typeof product.description === "string"
        ? product.description
        : product.description?.en || product.description?.ar || "";

    const primaryImage =
      !product?.images || product.images.length === 0
        ? "/placeholder.svg?height=400&width=400"
        : typeof product.images[0] === "string"
          ? product.images[0]
          : product.images[0]?.url || "/placeholder.svg?height=400&width=400";

    const secondaryImage = product?.images?.[1]
      ? typeof product.images[1] === "string"
        ? product.images[1]
        : product.images[1]?.url
      : undefined;

    const hasMultipleImages = Boolean(secondaryImage);

    const formatPrice = useCallback(
      (price: number): string =>
        new Intl.NumberFormat(locale, {
          style: "currency",
          currency: "EGP",
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        }).format(price),
      [locale],
    );

    const isWishlisted = product?.id ? isInWishlist(product.id) : false;

    const handleAddToCart = useCallback(
      async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (isAddingToCart || !product?.id) return;

        setIsAddingToCart(true);
        try {
          if (onAddToCart) {
            await onAddToCart(product.id);
          } else {
            const cartItem = {
              productId: product.id,
              variantId: firstVariant?.id,
              sku: displaySku,
              name: productName,
              image:
                typeof primaryImage === "string"
                  ? primaryImage
                  : "/placeholder.svg",
              productType: product.productType || "Normal",
              quantity: 1,
              comparePrice: comparePrice,
              finalPrice,
              discountValue,
              discountPercentage,
              discountAriaLabel,
              product: product || undefined,
              productSlug,
              appliedOffer,
            };
            dispatch(addItemToCart(cartItem));
            // add alert dialog
            setOpen(true);
            // ===== add alert dialog ======
          }
        } catch (error) {
          console.error(error);
          toast.error(
            isRTL
              ? "حدث خطأ أثناء إضافة المنتج إلى السلة"
              : "Error adding product to cart",
            {
              duration: 3000,
              position: isRTL ? "bottom-left" : "bottom-right",
            },
          );
        } finally {
          setTimeout(() => setIsAddingToCart(false), 1000);
        }
      },
      [
        onAddToCart,
        product?.id,
        productName,
        primaryImage,
        finalPrice,
        comparePrice,
        displaySku,
        firstVariant?.id,
        dispatch,
        isRTL,
        isAddingToCart,
      ],
    );

    const handleAddToWishlist = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!product?.id) return;

        const wishlistItem = {
          productId: product.id,
          name: productName,
          image:
            typeof primaryImage === "string"
              ? primaryImage
              : "/placeholder.svg",
          productType: product.productType || "Normal",
          finalPrice,
          comparePrice: comparePrice,
          sku: displaySku,
          variantId: firstVariant?.id,
          slug: productSlug,
          appliedOffer,
        };
        toggleWishlist(wishlistItem);
        onAddToWishlist?.(product.id);
      },
      [
        toggleWishlist,
        product,
        productName,
        primaryImage,
        finalPrice,
        comparePrice,
        displaySku,
        firstVariant?.id,
        onAddToWishlist,
      ],
    );

    const handleQuickView = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (product?.id) onQuickView?.(product.id);
      },
      [onQuickView, product?.id],
    );

    const handleImageLoad = useCallback(() => setIsImageLoading(false), []);
    const handleImageError = useCallback(() => {
      setImageError(true);
      setIsImageLoading(false);
    }, []);

    const productAriaLabel = isRTL
      ? `منتج ${productName}، السعر ${formatPrice(finalPrice)}`
      : `Product ${productName}, price ${formatPrice(finalPrice)}`;

    const discountAriaLabel =
      discountValue > 0
        ? isRTL
          ? `خصم ${discountPercentage}%`
          : `${discountPercentage}% discount`
        : undefined;

    return (
      <motion.article
        className={`
    group relative h-full bg-white rounded-xl sm:rounded-2xl
    overflow-hidden border border-gray-100 shadow-sm
    transition-all duration-500 ease-out
    hover:shadow-2xl hover:shadow-slate-200/60
    hover:border-gray-200
    sm:hover:-translate-y-2
    focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2
    ${className}
    `}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        role="article"
        aria-label={productAriaLabel}
      >
        {/* Image Section */}
        <div className="relative overflow-hidden ">
          <Link
            href={`/products/${productSlug}`}
            className="block relative group/image focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset "
            aria-label={
              isRTL
                ? `عرض تفاصيل ${productName}`
                : `View ${productName} details`
            }
          >
            <div
              className="
    relative
    aspect-square sm:aspect-[1/1]
    bg-gradient-to-br from-gray-50 w-full to-gray-100
    max-h-[120px] sm:max-h-none
    flex items-center justify-center
  "
            >
              <Image
                src={
                  imageError
                    ? "/placeholder.svg?height=400&width=400"
                    : primaryImage
                }
                alt={productName}
                fill
                className={`object-contain !transition-all duration-700 ease-out ${
                  isImageLoading
                    ? "scale-110 blur-sm opacity-0"
                    : "scale-100 blur-0 opacity-100"
                } group-hover/image:scale-110 ${
                  hasMultipleImages && isHovered ? "opacity-0" : "opacity-100"
                }`}
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                priority={priority}
                onLoad={handleImageLoad}
                onError={handleImageError}
                quality={90}
              />
              {hasMultipleImages && !imageError && (
                <Image
                  src={
                    typeof secondaryImage === "string"
                      ? secondaryImage
                      : "/placeholder.svg"
                  }
                  alt={`${productName} - ${
                    isRTL ? "عرض بديل" : "alternate view"
                  }`}
                  fill
                  className={`object-cover transition-all duration-700 ease-out ${
                    isHovered ? "opacity-100 scale-110" : "opacity-0 scale-100"
                  }`}
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                  quality={90}
                />
              )}
              {isImageLoading && (
                <div className="absolute inset-0">
                  <div className="w-full h-full bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse" />
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent animate-shimmer" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </Link>

          <div className="absolute inset-0 pointer-events-none">
            {/* Discount */}
            {discountValue > 0 && (
              <motion.div
                initial={{ scale: 0, rotate: -12 }}
                animate={{ scale: 1, rotate: -12 }}
                className={`absolute top-3 ${
                  isRTL ? "left-3" : "right-3"
                } pointer-events-auto`}
              >
                <Badge
                  className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold px-3 py-1.5 text-sm shadow-lg border-2 border-white/20 backdrop-blur-sm transform rotate-[-12deg] hover:rotate-[-8deg] transition-transform duration-200"
                  aria-label={discountAriaLabel}
                >
                  <Zap className="w-3 h-3 mr-1" />-{discountPercentage}%
                </Badge>
              </motion.div>
            )}

            {/***** Discount *****/}
            {/* Offer name */}
            {appliedOffer && discountValue > 0 && (
              <motion.div
                initial={{ scale: 0, rotate: -12 }}
                animate={{ scale: 1, rotate: -12 }}
                className={`absolute top-16 ${
                  isRTL ? "left-3" : "right-3"
                } pointer-events-auto`}
              >
                <Badge
                  className="bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-bold px-2 py-1 text-sm shadow-lg border-2 border-white/20 backdrop-blur-sm transform rotate-[-12deg] hover:rotate-[-8deg] transition-transform duration-200"
                  aria-label={
                    isRTL ? appliedOffer.name.ar : appliedOffer.name.en
                  }
                >
                  <Zap className="w-3 h-3 mr-1" />
                  {isRTL ? appliedOffer.name.ar : appliedOffer.name.en}
                </Badge>
              </motion.div>
            )}
            {/***** Offer name  ******/}
            {showQuickActions && (
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
                    transition={{ duration: 0.5, staggerChildren: 0.05 }}
                    className={`absolute top-3 ${
                      isRTL ? "right-3" : "left-3"
                    } flex flex-col gap-2 pointer-events-auto`}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <Button
                        size="sm"
                        variant="secondary"
                        className={`w-10 h-10 p-0 rounded-full bg-white/95 backdrop-blur-md hover:bg-white shadow-lg hover:shadow-xl border border-white/20 transition-all duration-200 hover:scale-110 ${
                          isWishlisted
                            ? "text-red-500"
                            : "text-gray-600 hover:text-red-500"
                        }`}
                        onClick={handleAddToWishlist}
                        aria-label={
                          isRTL ? "أضف إلى المفضلة" : "Add to wishlist"
                        }
                      >
                        <Heart
                          className={`w-4 h-4 transition-all duration-200 ${
                            isWishlisted ? "fill-current" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </Button>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 }}
                    >
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-10 h-10 p-0 rounded-full bg-white/95 backdrop-blur-md hover:bg-white shadow-lg hover:shadow-xl border border-white/20 text-gray-600 hover:text-black transition-all duration-200 hover:scale-110"
                        onClick={handleQuickView}
                        aria-label={isRTL ? "معاينة سريعة" : "Quick view"}
                      >
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      </Button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>

        <div className="flex flex-col flex-1 p-3 sm:p-5">
          <Link
            href={`/products/${productSlug}`}
            className="group/title rounded-lg -mx-1 px-1 py-1 duration-200 hover:bg-gray-50"
          >
            <h3
              className={`font-bold text-gray-900 line-clamp-2 leading-tight group-hover/title:text-black duration-500 text-lg mb-2 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {productName}
            </h3>
          </Link>

          {productDescription && (
            <div
              className={`text-gray-600 text-[11px] mb-4 line-clamp-2 leading-relaxed ${
                isRTL ? "text-right" : "text-left"
              }`}
              dangerouslySetInnerHTML={{
                __html:
                  productDescription.length > 120
                    ? `${productDescription.substring(0, 120)}...`
                    : productDescription,
              }}
            />
          )}

          <div className="mt-auto">
            <div
              className={`flex flex-col gap-2 mb-5 ${
                isRTL ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`flex items-baseline gap-3 flex-wrap ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <span
                  className="text-lg font-bold text-gray-900"
                  aria-label={
                    isRTL
                      ? `السعر الحالي ${formatPrice(finalPrice)}`
                      : `Current price ${formatPrice(finalPrice)}`
                  }
                >
                  {formatPrice(finalPrice)}
                </span>
                {discountValue > 0 && comparePrice && (
                  <span
                    className="text-lg text-gray-400 line-through font-medium"
                    aria-label={
                      isRTL
                        ? `السعر الأصلي ${formatPrice(comparePrice)}`
                        : `Original price ${formatPrice(comparePrice)}`
                    }
                  >
                    {formatPrice(comparePrice)}
                  </span>
                )}
              </div>
              {/* {discountValue > 0 && (
                <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  {isRTL
                    ? `وفر ${formatPrice(discountValue)}`
                    : `Save ${formatPrice(discountValue)}`}
                </span>
              )} */}
            </div>

            <Button
              onClick={handleAddToCart}
              disabled={isAddingToCart || !product.inventory?.totalStock}
              className="
    w-full
    bg-primary text-white font-semibold
    rounded-lg shadow-lg hover:shadow-xl
    transition-all duration-300 ease-out
    disabled:opacity-70 disabled:cursor-not-allowed
    transform active:scale-95
    flex items-center justify-center

    /* Mobile */
    text-xs

    /* Desktop */
    sm:text-sm sm:py-2.5 sm:gap-2
  "
              aria-label={isRTL ? "أضف إلى السلة" : "Add to cart"}
            >
              <motion.div
                animate={isAddingToCart ? { rotate: 360 } : { rotate: 0 }}
                transition={{
                  duration: 0.6,
                  repeat: isAddingToCart ? Infinity : 0,
                }}
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              </motion.div>
              <span>
                {isAddingToCart
                  ? isRTL
                    ? "جاري الإضافة..."
                    : "Adding..."
                  : isRTL
                    ? "أضف إلى السلة"
                    : "Add to Cart"}
              </span>
            </Button>
          </div>
        </div>
      </motion.article>
    );
  },
);
ProductCard.displayName = "ProductCard";
