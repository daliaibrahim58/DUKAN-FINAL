"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, Heart, ShoppingCart, Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { ProductError } from "./product-error";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useGetProductDetailsQuery } from "@/redux/features/productApi";
import { useAppDispatch, useAppSelector } from "@/redux/app/hooks";
import { addItemToCart } from "@/redux/features/cart/cartSlice";
import { useWishlist } from "@/hooks/use-wishlist";
import { useLocale } from "next-intl";
import { getFinalDiscount } from "@/utils/getProductOffers";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/app/store";
import { Product, ProductImage } from "@/types/product";
import { CartItem } from "@/redux/features/cart/cartSlice";
import { WishlistItem } from "@/redux/features/wishlist/wishlistSlice";
import { useOpenCartContext } from "@/context/open-cart-context";

interface ProductDetailsProps {
  slug: string;
}

export function ProductDetails({ slug }: ProductDetailsProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { data, isLoading, isError, error } = useGetProductDetailsQuery(slug);
  const product: Product | null = data?.data.product || null;
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isInCart, setIsInCart] = useState(false);
  const { appliedOffer, discountValue, discountPercentage, finalPrice } =
    getFinalDiscount(product);
  const { user } = useSelector((state: RootState) => state.auth);
  const { setOpen } = useOpenCartContext();

  const productName: string = !product?.name
    ? "Product"
    : typeof product.name === "string"
      ? product.name
      : isRTL
        ? (product.name.ar ?? "Product")
        : (product.name.en ?? "Product");

  const hasVariants =
    product?.variants?.hasVariants &&
    product?.variants?.variantsList?.length > 0;
  const firstVariant = hasVariants ? product?.variants?.variantsList[0] : null;
  const comparePrice = product?.pricing?.comparePrice ?? 0;

  useEffect(() => {
    if (product && product?.variants?.hasVariants) {
      const initialVariants: Record<string, string> = {};
      product.variants.variantTypes.forEach((type: any) => {
        const firstAvailable = type.values.find((v: any) => v.isAvailable);
        if (firstAvailable) initialVariants[type.id] = firstAvailable.id;
      });
      setSelectedVariants(initialVariants);
    }
  }, [product]);

  const handleVariantChange = (typeId: string, valueId: string) => {
    setSelectedVariants((prev) => ({ ...prev, [typeId]: valueId }));
  };

  const getCurrentVariant = () => {
    if (!product?.variants?.hasVariants) return null;
    return product.variants.variantsList.find((variant: any) =>
      variant.combination.every(
        (combo: any) => selectedVariants[combo.type.id] === combo.value.id,
      ),
    );
  };
  const currentVariant = getCurrentVariant();

  const existingCartItem = cartItems.find((item) => {
    if (product?.variants?.hasVariants && currentVariant)
      return (
        item.productId === product.id && item.variantId === currentVariant.id
      );
    return item.productId === product?.id && !item.variantId;
  });

  const getImageUrl = (img: string | ProductImage | undefined) =>
    typeof img === "string" ? img : img?.url;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.success(
        isRTL ? `يجب تسجيل الدخول اولا` : `You should login first`,
        { duration: 2000 },
      );
      return;
    }
    if (isAddingToCart) return;
    setIsAddingToCart(true);
    try {
      if (product?.variants?.hasVariants && currentVariant) {
        const allVariantsSelected = product.variants.variantTypes.every(
          (type) => selectedVariants[type.id],
        );
        if (!allVariantsSelected) {
          toast.error(
            isRTL ? "يرجى اختيار جميع الخيارات" : "Please select all options",
            { duration: 3000 },
          );
          return;
        }
      }
      const cartItem: CartItem = {
        productId: product?.id || "",
        variantId: currentVariant?.id,
        name: productName,
        image:
          getImageUrl(currentVariant?.images?.[0]) ||
          getImageUrl(product?.images?.[0]) ||
          "/placeholder.svg",
        productType: product?.productType || "Normal",
        quantity: quantity,
        comparePrice: currentVariant?.comparePrice,
        sku: currentVariant?.sku || product?.sku,
        appliedOffer,
        finalPrice,
        discountValue,
        discountPercentage,
      };
      dispatch(addItemToCart(cartItem));
      setOpen(true);
      setIsInCart(true);
      setTimeout(() => setIsInCart(false), 2000);
    } catch (error) {
      toast.error(
        isRTL ? "حدث خطأ أثناء إضافة المنتج" : "Error adding product",
        { duration: 3000 },
      );
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleAddToWishlist = () => {
    if (!product) return;
    const variantId =
      product?.variants?.hasVariants && currentVariant
        ? currentVariant.id
        : undefined;
    const wishlistItem: WishlistItem = {
      productId: product.id,
      variantId,
      sku: currentVariant?.sku || product.sku,
      name: productName,
      image:
        getImageUrl(currentVariant?.images?.[0]) ??
        getImageUrl(product.images[0]) ??
        "/placeholder.svg",
      productType: product.productType || "Normal",
      comparePrice: currentVariant?.comparePrice,
      slug: product.slug,
      addedAt: new Date().toISOString(),
      appliedOffer,
      discountPercentage,
      finalPrice,
    };
    toggleWishlist(wishlistItem);
    const isCurrentlyInWishlist = isInWishlist(product.id, variantId);
    toast.success(
      isRTL
        ? isCurrentlyInWishlist
          ? "تمت الإضافة إلى المفضلة"
          : "تمت الإزالة من المفضلة"
        : isCurrentlyInWishlist
          ? "Added to wishlist"
          : "Removed from wishlist",
      { duration: 2000 },
    );
  };

  const getButtonContent = () => {
    if (existingCartItem)
      return (
        <>
          <ShoppingCart className="w-4 h-4 mr-2" />
          {isRTL ? "في السلة" : "In Cart"}
        </>
      );
    if (isAddingToCart)
      return (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          {isRTL ? "جاري الإضافة..." : "Adding..."}
        </>
      );
    return (
      <>
        <ShoppingCart className="w-4 h-4 mr-2" />
        {currentVariant?.stockStatus === "out_of_stock" ||
        currentVariant?.inventory === 0
          ? isRTL
            ? "غير متوفر"
            : "Out of Stock"
          : isRTL
            ? "أضف إلى السلة"
            : "Add to Cart"}
      </>
    );
  };

  const getStockStatusBadge = (status: string) => {
    switch (status) {
      case "in_stock":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            {isRTL ? "متوفر" : "In Stock"}
          </Badge>
        );
      case "low_stock":
        return (
          <Badge variant="destructive">
            {isRTL ? "كمية محدودة" : "Low Stock"}
          </Badge>
        );
      case "out_of_stock":
        return (
          <Badge variant="secondary">
            {isRTL ? "غير متوفر" : "Out of Stock"}
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatPrice = (price: number, currency: string) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EGP",
    }).format(price);

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        {isRTL ? "جاري التحميل..." : "Loading..."}
      </div>
    );
  if (isError)
    return (
      <ProductError
        error={error instanceof Error ? error.message : "An error occurred"}
        onRetry={() => window.location.reload()}
      />
    );
  if (!product)
    return (
      <ProductError error={isRTL ? "المنتج غير موجود" : "Product not found"} />
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          {discountValue > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`absolute top-3 ${isRTL ? "left-3" : "right-3"}`}
            >
              <Badge className="bg-red-500 text-white px-3 py-1.5 text-sm shadow-lg">
                <Zap className="w-3 h-3 mr-1" />-{discountPercentage}%
              </Badge>
            </motion.div>
          )}
          <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[480px] rounded-lg overflow-hidden border bg-white">
            <Image
              src={
                getImageUrl(product.images[selectedImage]) ?? "/placeholder.svg"
              }
              alt={productName}
              fill
              className="object-contain p-4"
              priority
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 border-2 rounded-lg overflow-hidden ${selectedImage === idx ? "border-primary shadow-md" : "border-gray-200"}`}
                >
                  <Image
                    src={getImageUrl(img) ?? "/placeholder.svg"}
                    alt={`${productName} ${idx + 1}`}
                    width={80}
                    height={80}
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            {productName}
          </h1>
          <div className="flex items-center gap-2">
            {" "}
            {/* smaller gap between stars and text */}
            <div className="flex items-center gap-1">
              {" "}
              {/* small gap between stars */}
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">(4.0)</span>
            <Separator orientation="vertical" className="h-4" />
            <span className="text-sm text-muted-foreground">
              SKU: {currentVariant?.sku || product.sku}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
              {formatPrice(finalPrice, product?.pricing?.currency ?? "EGP")}
            </div>
            {discountValue > 0 && (
              <div className="text-lg text-muted-foreground line-through">
                {formatPrice(comparePrice, product?.pricing?.currency ?? "EGP")}
              </div>
            )}
          </div>

          {discountValue > 0 && (
            <Badge className="bg-green-50 text-green-600 px-2 py-1">
              {isRTL
                ? `وفر ${formatPrice(discountValue, "EGP")}`
                : `Save ${formatPrice(discountValue, "EGP")}`}
            </Badge>
          )}

          <div className="space-y-3">
            {hasVariants &&
              product?.variants?.variantTypes?.map((variantType) => (
                <div key={variantType.id}>
                  <Label>{variantType.name}</Label>
                  <RadioGroup
                    value={selectedVariants[variantType.id] || ""}
                    onValueChange={(val) =>
                      handleVariantChange(variantType.id, val)
                    }
                    className="flex flex-wrap gap-3"
                  >
                    {variantType.values.map((value) => (
                      <div key={value.id}>
                        <RadioGroupItem
                          value={value.id}
                          id={value.id}
                          className="sr-only"
                          disabled={!value.isAvailable}
                        />
                        <Label
                          htmlFor={value.id}
                          className={`px-4 py-2 border rounded-lg cursor-pointer ${selectedVariants[variantType.id] === value.id ? "border-primary bg-primary text-white" : "border-gray-300 hover:bg-gray-50"} ${!value.isAvailable ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          {value.value}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              ))}
          </div>

          {/* Quantity + Buttons */}
          {/* Quantity and Actions */}
          <div className="space-y-6">
            <div className="space-y-3">
              <Label
                htmlFor="quantity"
                className="text-base font-semibold block"
              >
                {isRTL ? "الكمية" : "Quantity"}
              </Label>
              <div className="flex items-center gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-10 w-10 p-0 text-lg font-bold"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <span className="w-12 text-center text-lg font-medium">
                  {quantity}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-10 w-10 p-0 text-lg font-bold"
                  onClick={() => {
                    const maxQty =
                      currentVariant?.inventory ??
                      product?.inventory?.totalStock ??
                      10;
                    setQuantity((q) => Math.min(maxQty, q + 1));
                  }}
                  disabled={
                    quantity >=
                    (currentVariant?.inventory ??
                      product?.inventory?.totalStock ??
                      10)
                  }
                >
                  +
                </Button>
              </div>
            </div>

            {currentVariant && (
              <div className="text-sm text-muted-foreground bg-gray-50 p-3 rounded-lg">
                {currentVariant.inventory > 0
                  ? isRTL
                    ? `${currentVariant.inventory} قطعة متوفرة`
                    : `${currentVariant.inventory} items available`
                  : isRTL
                    ? "غير متوفر"
                    : "Out of stock"}
              </div>
            )}

            {/* Cart Status Indicator */}
            {existingCartItem && (
              <div className="text-sm text-blue-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
                {isRTL
                  ? `${existingCartItem.quantity} قطعة في السلة`
                  : `${existingCartItem.quantity} item(s) in cart`}
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-4 pt-2">
              <Button
                size="lg"
                className={`flex-1 p-3 md:p-0 md:h-14 text-base font-semibold transition-all duration-200 ${
                  isInCart
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : existingCartItem
                      ? "bg-gray-600 hover:bg-gray-700 text-white"
                      : "bg-secondary-foreground hover:bg-secondary-foreground/80 text-white"
                }`}
                onClick={handleAddToCart}
                disabled={
                  isAddingToCart ||
                  currentVariant?.stockStatus === "out_of_stock" ||
                  currentVariant?.inventory === 0 ||
                  (!currentVariant &&
                    product?.inventory?.stockStatus === "out_of_stock")
                }
              >
                {getButtonContent()}
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleAddToWishlist}
                className="md:h-14 px-6 border-2 hover:bg-red-50 hover:border-red-200 transition-all duration-200"
              >
                <Heart
                  className={`w-5 h-5 transition-colors duration-200 ${
                    isInWishlist(
                      product.id,
                      product?.variants?.hasVariants && currentVariant
                        ? currentVariant.id
                        : undefined,
                    )
                      ? "fill-red-500 text-red-500"
                      : "hover:text-red-500"
                  }`}
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
