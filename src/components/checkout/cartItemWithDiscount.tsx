4;
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { CartItem } from "@/redux/features/cart/cartSlice";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/app/store";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/redux/app/hooks";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Trash2 } from "lucide-react";

import {
  removeItemFromCart,
  updateItemQuantity,
} from "@/redux/features/cart/cartSlice";
import { toast } from "sonner";
import { useGetProductDetailsQuery } from "@/redux/features/productApi";
import { Product } from "@/types/product";

const CartItemWithDiscount = ({
  item,
  isRTL,
}: {
  item: CartItem;
  isRTL: boolean;
}) => {
  const dispatch = useAppDispatch();

  const { data } = useGetProductDetailsQuery(item.productSlug ?? "", {
    skip: !item.productSlug,
  });

  const productName = !item?.name
    ? "Product"
    : typeof item.name === "string"
    ? item.name
    : isRTL
    ? item.name.ar || item.name.en || "Product"
    : item.name?.en || item.name?.ar || "Product";

  const comparePrice = item?.comparePrice ?? 0;

  // Helper
  const handleQuantityChange = (
    productId: string,
    variantId: string | undefined,
    newQty: number
  ) => {
    if (newQty <= 0) {
      dispatch(removeItemFromCart({ productId, variantId }));
    } else {
      dispatch(updateItemQuantity({ productId, variantId, quantity: newQty }));
    }
  };

  const handleRemoveItem = (productId: string, variantId?: string) => {
    dispatch(removeItemFromCart({ productId, variantId }));
    toast.success(
      isRTL ? "تم إزالة المنتج من السلة" : "Item removed from cart",
      { position: isRTL ? "top-left" : "top-right" }
    );
  };

  return (
    <div
      key={`${item.productId}-${item.variantId || ""}`}
      className="relative flex items-center gap-4"
    >
      <div>
        <Image
          src={
            typeof item.image === "string"
              ? item.image
              : item.image.url || "/placeholder.png"
          }
          alt={productName}
          width={64}
          height={64}
          className="rounded-md object-cover"
        />
        {/* Discount + Offer: absolute over image, column */}
        <div
          className={`absolute top-1 ${
            isRTL ? "-left-3" : "-right-3"
          } flex  gap-1 pointer-events-auto`}
        >
          {Number(item.discountValue) > 0 && (
            <motion.div
              initial={{ scale: 0, rotate: -12 }}
              animate={{ scale: 1, rotate: -12 }}
            >
              <Badge
                className="bg-gradient-to-r from-red-500 to-red-600 text-white font-bold px-2 py-0.5 text-[10px] shadow-sm border border-white/20 backdrop-blur-sm transform rotate-[-12deg] hover:rotate-[-8deg] transition-transform duration-200"
                aria-label={item.discountAriaLabel}
              >
                <Zap className="w-3 h-3 mr-0.5" />-{item.discountPercentage}%
              </Badge>
            </motion.div>
          )}

          {item.appliedOffer && (
            <motion.div
              initial={{ scale: 0, rotate: -12 }}
              animate={{ scale: 1, rotate: -12 }}
            >
              <Badge
                className="bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold px-2 py-0.5 text-[10px] shadow-sm border border-white/20 backdrop-blur-sm transform rotate-[-12deg] hover:rotate-[-8deg] transition-transform duration-200"
                aria-label={
                  isRTL ? item.appliedOffer.name.ar : item.appliedOffer.name.en
                }
              >
                <Zap className="w-3 h-3 mr-0.5" />
                {isRTL ? item.appliedOffer.name.ar : item.appliedOffer.name.en}
              </Badge>
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex-1">
        <div className="font-medium">{productName}</div>
        <div className="text-sm text-gray-500">
          {isRTL ? "الكمية" : "Qty"}: {item.quantity}
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border border-gray-200 rounded-md">
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6"
              onClick={() =>
                handleQuantityChange(
                  item.productId,
                  item.variantId,
                  item.quantity - 1
                )
              }
            >
              -
            </Button>
            <span className="px-2 text-xs">{item.quantity}</span>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6"
              onClick={() =>
                handleQuantityChange(
                  item.productId,
                  item.variantId,
                  item.quantity + 1
                )
              }
            >
              +
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleRemoveItem(item.productId, item.variantId)}
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </Button>
        </div>
      </div>

      <div className="text-right flex flex-col items-end">
        <p className="text-sm font-medium text-black">
          EGP {(item.finalPrice ?? 0 * item.quantity).toFixed(2)}
        </p>
        {item.comparePrice && item.comparePrice > (item.finalPrice || 0) && (
          <>
            <p className="text-xs text-gray-400 line-through">
              EGP {(comparePrice * item.quantity).toFixed(2)}
            </p>
            <p className="text-xs text-[rgb(249,130,47)]">
              {isRTL ? "توفير: " : "Save: "}EGP{" "}
              {(
                (comparePrice - (item.finalPrice ?? 0)) *
                item.quantity
              ).toFixed(2)}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default CartItemWithDiscount;
