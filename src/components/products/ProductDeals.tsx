"use client"

import { useState } from "react"
import Image from "next/image"
import { useLocale } from "next-intl"
import { useGetAllProductsQuery } from "@/redux/features/productApi"
import { ShoppingCart, Heart, ArrowRight, Eye } from "lucide-react"
import { Card, CardContent } from "../ui/card"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Link, type Locale } from "@/i18n/routing"
import { cn } from "@/lib/utils"
import { buttonVariants } from "../shared/button"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import { useDispatch } from "react-redux"
import { addItemToCart } from "@/redux/features/cart/cartSlice"
import { useWishlist } from "@/hooks/use-wishlist"
import { toast } from "sonner"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

export function ProductDeals() {
  const locale = useLocale() as Locale
  const dispatch = useDispatch()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()

  const { data, isLoading } = useGetAllProductsQuery({
    page: 1,
    limit: 8,
  })

  const products = data?.data.products || []
  


  // Format price based on locale
  const formatPrice = (price: number, discount = 0) => {
    const finalPrice = discount > 0 ? price * (1 - discount / 100) : price
    const currency = locale === "ar" ? "ج.م" : "EGP"
    if (locale === "ar") {
      return `${finalPrice.toFixed(2)} ${currency}`
    }
    return `${currency} ${finalPrice.toFixed(2)}`
  }

  const handleWishlistToggle = (product: any) => {
    const hasVariants = product.variants?.hasVariants && product.variants.variantsList && product.variants.variantsList.length > 0;
    const firstVariant = hasVariants ? product.variants.variantsList[0] : null;

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      toast.success(
        locale === "ar" 
          ? "تم إزالة المنتج من قائمة الأمنيات"
          : "Removed from wishlist",
        {
          position: locale === "ar" ? "bottom-left" : "bottom-right",
        }
      )
    } else {
      addToWishlist({
        productId: product.id,
        name: typeof product.name === 'string' ? product.name : (product.name?.en || product.name?.ar || 'Product'),
        image: product.images?.[0] || "", // Fix: images are strings, not objects
        finalPrice: (() => {
          const hasVariants = product.variants?.hasVariants && product.variants.variantsList && product.variants.variantsList.length > 0;
          const firstVariant = hasVariants ? product.variants.variantsList[0] : null;
          return firstVariant ? firstVariant.price : product.pricing?.basePrice;
        })(),
        comparePrice: (() => {
          const hasVariants = product.variants?.hasVariants && product.variants.variantsList && product.variants.variantsList.length > 0;
          const firstVariant = hasVariants ? product.variants.variantsList[0] : null;
          return firstVariant ? firstVariant.comparePrice : product.pricing?.basePrice;
        })(),
        variantId: firstVariant?.id,
        slug:product.slug
      })
      toast.success(
        locale === "ar" 
          ? "تم إضافة المنتج إلى قائمة الأمنيات"
          : "Added to wishlist",
        {
          position: locale === "ar" ? "bottom-left" : "bottom-right",
        }
      )
    }
  }

  const handleAddToCart = (product: any) => {
    // Determine if product has variants and get first variant info
    const hasVariants = product.variants?.hasVariants && product.variants.variantsList && product.variants.variantsList.length > 0;
    const firstVariant = hasVariants ? product.variants.variantsList[0] : null;
    
    dispatch(addItemToCart({
      productId: product.id,
      variantId: firstVariant?.id, // Fix: variants have 'id' not '_id'
      name: typeof product.name === 'string' ? product.name : (product.name?.en || product.name?.ar || 'Product'),
      image: product.images?.[0] || "", // Fix: images are strings, not objects
      productType: product.productType || "Normal",
      quantity: 1,
      finalPrice: firstVariant ? firstVariant.price : product.pricing?.basePrice,
      comparePrice: firstVariant ? firstVariant.comparePrice : product.pricing?.basePrice,
      sku: firstVariant ? firstVariant.sku : product.sku
    }))
    
    toast.success(
      locale === "ar" 
        ? "تم إضافة المنتج إلى السلة"
        : "Added to cart",
      {
        position: locale === "ar" ? "bottom-left" : "bottom-right",
      }
    )
  }

  // Enhanced Product Card Component
  const ProductCard = ({ product }: { product: any }) => {
    const [isHovered, setIsHovered] = useState(false)
    const isWishlisted = isInWishlist(product.id)
    
    // Handle variants for pricing
    const hasVariants = product.variants?.hasVariants && product.variants.variantsList && product.variants.variantsList.length > 0;
    const firstVariant = hasVariants ? product.variants.variantsList[0] : null;
    const displayPrice = firstVariant ? firstVariant.price : product.pricing?.basePrice;
    const displayComparePrice = firstVariant ? firstVariant.comparePrice : product.pricing?.basePrice;
  
    
    // Ensure we have valid prices
    const validPrice = displayPrice && !isNaN(displayPrice) ? displayPrice : 0;
    const validComparePrice = displayComparePrice && !isNaN(displayComparePrice) ? displayComparePrice : 0;
    
    const discountPercentage =
      validComparePrice && validComparePrice > validPrice
        ? Math.round(((validComparePrice - validPrice) / validComparePrice) * 100)
        : 0

    return (
      <Card
        className="group relative overflow-hidden transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-1 bg-white border border-gray-100 shadow-sm h-full flex flex-col hover:border-gray-200 hover:bg-gray-50/30"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <Badge className={`absolute top-3 z-20 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 shadow-lg text-xs font-semibold px-2 py-1 transition-all duration-300 ease-out ${
            locale === "ar" ? "right-3" : "left-3"
          }`}>
            {locale === "ar" ? `${discountPercentage}% خصم` : `-${discountPercentage}%`}
          </Badge>
        )}

        {/* Action Buttons */}
        <div className={`absolute top-3 z-20 flex flex-col gap-2 transition-all duration-700 ease-out transform ${
          locale === "ar" 
            ? "left-3" 
            : "right-3"
        } ${
          isHovered 
            ? "opacity-100 translate-x-0 scale-100" 
            : "opacity-0 translate-x-4 scale-95"
        }`}>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-sm transition-all duration-200 hover:scale-110 active:scale-95 hover:shadow-md"
            onClick={() => handleWishlistToggle(product)}
          >
            <Heart
              className={`h-4 w-4 transition-all duration-200 ${isWishlisted ? "text-red-500 fill-red-500 scale-110" : "text-gray-600 hover:text-red-400"}`}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-sm transition-all duration-200 hover:scale-110 active:scale-95 hover:shadow-md"
            asChild
          >
            <Link href={`/products/${product.slug}`}>
              <Eye className="h-4 w-4 text-gray-600 hover:text-blue-600 transition-colors duration-700" />
            </Link>
          </Button>
        </div>

        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <Image
            src={product.images?.[0] || "/placeholder.svg?height=300&width=300&query=product"}
            alt={typeof product.name === 'string' ? product.name : (product.name?.en || product.name?.ar || 'Product')}
            fill
            className="object-cover transition-all duration-700 ease-out group-hover:scale-105"
            onError={(e) => {
              console.error('Image failed to load:', product.images?.[0]);
              // Fallback to placeholder on error
              const target = e.target as HTMLImageElement;
              target.src = "/placeholder.svg?height=300&width=300&query=product";
            }}
          />

          {/* Quick Add to Cart - appears on hover */}
          <div
            className={`absolute inset-x-4 bottom-4 transition-all duration-700 ease-out ${
              isHovered
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-6 scale-95"
            }`}
          >
            <Button
              onClick={() => handleAddToCart(product)}
              className="w-full bg-black hover:bg-gray-800 text-white shadow-lg text-sm py-2 transform transition-all duration-200 hover:scale-105 active:scale-95 hover:shadow-xl"
              size="sm"
            >
              <ShoppingCart className={`h-4 w-4 transition-all duration-200 ${
                locale === "ar" ? "ml-2" : "mr-2"
              }`} />
              {locale === "ar" ? "أضف للسلة" : "Quick Add"}
            </Button>
          </div>
        </div>

        <CardContent className="p-4 flex-1 flex flex-col">
          {/* Product Name */}
          <Link href={`/products/${product.slug}`} className="group/link">
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem] group-hover/link:text-blue-600 transition-all duration-200 leading-tight text-sm lg:text-base group-hover/link:translate-x-1">
              {typeof product.name === 'string' ? product.name : (product.name?.en || product.name?.ar || 'Product')}
            </h3>
          </Link>

          {/* Description */}
          {product.description && (
            <div
              dangerouslySetInnerHTML={{
                __html:
                  (() => {
                    const description = typeof product.description === 'string' 
                      ? product.description 
                      : (product.description?.en || product.description?.ar || '');
                    return description.length > 80
                      ? `${description.substring(0, 80)}...`
                      : description;
                  })(),
              }}
              className="text-sm text-gray-600 mb-3 line-clamp-2 flex-1"
            />
          )}

          {/* Rating */}
          {/* Rating removed - not available in API response */}

          {/* Pricing */}
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-baseline space-x-2">
              <span className="text-lg font-bold text-gray-900">
                {validPrice > 0 ? formatPrice(validPrice, discountPercentage) : 'Price not available'}
              </span>
              {validComparePrice && validComparePrice > validPrice && (
                <span className="text-sm text-gray-500 line-through">{formatPrice(validComparePrice)}</span>
              )}
            </div>

            {discountPercentage > 0 && (
              <div className="text-right">
                <span className="text-sm font-medium text-green-600">
                  {locale === "ar" ? "وفر" : "Save"} {formatPrice(validComparePrice - validPrice)}
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  // Enhanced Loading Component
  const LoadingCard = () => (
    <Card className="h-full flex flex-col animate-pulse">
      <div className="aspect-square bg-gray-200 rounded-t-lg"></div>
      <CardContent className="p-4 flex-1 flex flex-col">
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/4 mb-3"></div>
        <div className="flex justify-between items-center mt-auto">
          <div className="h-5 bg-gray-200 rounded w-20"></div>
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        </div>
      </CardContent>
    </Card>
  )

  if (isLoading) {
    return (
      <section className="py-12">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
            <div className="h-10 bg-gray-200 rounded w-24 animate-pulse"></div>
          </div>

          {/* Mobile Loading */}
          <div className="block lg:hidden">
            <div className="flex gap-4 overflow-hidden">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-48">
                  <LoadingCard />
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Loading */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <LoadingCard key={i} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {locale === "ar" ? "منتجات مميزة" : "Featured Products"}
            </h2>
            <p className="text-gray-600">
              {locale === "ar"
                ? "اكتشف أفضل المنتجات المختارة خصيصاً لك"
                : "Discover our handpicked selection of premium products"}
            </p>
          </div>
          <Link
            href={`/products`}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "flex items-center gap-2 text-blue-950 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 hover:shadow-sm",
            )}
          >
            {locale === "ar" ? "عرض الكل" : "View All"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Swiper */}
        <div className="block lg:hidden">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.2}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.5,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2.5,
                spaceBetween: 24,
              },
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet !bg-gray-300 !w-2 !h-2",
              bulletActiveClass: "swiper-pagination-bullet-active !bg-blue-600 !w-6",
            }}
            className="w-full pb-12"
            style={{ height: "auto" }}
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="h-auto">
                <div className="h-full">
                  <ProductCard product={product} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6">
          {products.map((product , index:number) => (
            <ProductCard key={index+1} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {locale === "ar" ? "لا توجد منتجات" : "No Products Found"}
            </h3>
            <p className="text-gray-600">
              {locale === "ar"
                ? "لم نتمكن من العثور على أي منتجات في الوقت الحالي"
                : "We couldn't find any products at the moment"}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
