"use client";

import { useState, useEffect } from "react";
import { X, ShoppingCart, Trash2, Plus, Minus } from "lucide-react";
import { Button } from "@/components/shared/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/shared/sheet";
import { Badge } from "@/components/shared/badge";
import { useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/app/hooks";
import {
  removeItemFromCart,
  updateItemQuantity,
  clearCart,
  loadCartFromLocalStorage,
  setCartItems,
} from "@/redux/features/cart/cartSlice";
import { useOpenCartContext } from "@/context/open-cart-context";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/app/store";
import { useRouter } from "next/navigation";
import LoginForm from "../Auth/LoginForm";

export default function CartDrawer() {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const { open, setOpen } = useOpenCartContext();
  const [openLoginModal, setOpenLoginModal] = useState(false);

  const router = useRouter();

  const dispatch = useAppDispatch();
  const {
    items: cartItems,
    totalQuantity,
    totalPrice,
  } = useAppSelector((state) => state.cart);
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const savedCart = loadCartFromLocalStorage();
    if (savedCart.items.length > 0) {
      dispatch(setCartItems(savedCart.items));
    }
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setOpenLoginModal(false);
    }
  }, [user, locale]);

  const handleUpdateQuantity = (
    productId: string,
    variantId: string | undefined,
    newQuantity: number
  ) => {
    if (newQuantity < 1) return;
    dispatch(
      updateItemQuantity({ productId, variantId, quantity: newQuantity })
    );
  };

  const handleRemoveItem = (
    productId: string,
    variantId: string | undefined
  ) => {
    dispatch(removeItemFromCart({ productId, variantId }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handelCheckOut = () => {
    setOpen(false);
    if (!user) {
      setOpenLoginModal(true);
      return;
    }

    router.push(`/${locale}/checkout`);
  };

  return (
    <div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            <span>
              <svg
                className="text-[rgb(249,130,47)]"
                viewBox="0 0 21 21"
                width={"30px"}
                height={"30px"}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 8H17.1597C18.1999 8 19.0664 8.79732 19.1528 9.83391L19.8195 17.8339C19.9167 18.9999 18.9965 20 17.8264 20H6.1736C5.00352 20 4.08334 18.9999 4.18051 17.8339L4.84718 9.83391C4.93356 8.79732 5.80009 8 6.84027 8H8M16 8H8M16 8L16 7C16 5.93913 15.5786 4.92172 14.8284 4.17157C14.0783 3.42143 13.0609 3 12 3C10.9391 3 9.92172 3.42143 9.17157 4.17157C8.42143 4.92143 8 5.93913 8 7L8 8M16 8L16 12M8 8L8 12"
                  stroke="#000"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-[rgb(249,130,47)] text-white">
              {totalQuantity}
            </Badge>
            <span className="sr-only">
              {locale === "ar" ? "عربة التسوق" : "Shopping Cart"}
            </span>
          </Button>
        </SheetTrigger>

        <SheetContent
          side={isRTL ? "left" : "right"}
          className="w-full sm:w-[450px]"
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <svg
                  className="text-[rgb(249,130,47)]"
                  width="24px"
                  height="24px"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16 8H17.1597C18.1999 8 19.0664 8.79732 19.1528 9.83391L19.8195 17.8339C19.9167 18.9999 18.9965 20 17.8264 20H6.1736C5.00352 20 4.08334 18.9999 4.18051 17.8339L4.84718 9.83391C4.93356 8.79732 5.80009 8 6.84027 8H8M16 8H8M16 8L16 7C16 5.93913 15.5786 4.92172 14.8284 4.17157C14.0783 3.42143 13.0609 3 12 3C10.9391 3 9.92172 3.42143 9.17157 4.17157C8.42143 4.92143 8 5.93913 8 7L8 8M16 8L16 12M8 8L8 12"
                    stroke="#000"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h2 className="text-lg font-semibold text-black">
                  {locale === "ar" ? "عربة التسوق" : "Shopping Cart"}
                </h2>
                <Badge
                  variant="secondary"
                  className="text-sm text-[rgb(249,130,47)] bg-[rgb(249,130,47,0.15)]"
                >
                  {totalQuantity} {locale === "ar" ? "عناصر" : "items"}
                </Badge>
              </div>
              {cartItems.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearCart}
                  className="text-[rgb(249,130,47)] hover:text-white hover:bg-[rgb(249,130,47)] transition-colors"
                >
                  {locale === "ar" ? "مسح الكل" : "Clear All"}
                </Button>
              )}
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-3">
              <AnimatePresence>
                {cartItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center py-12"
                  >
                    <ShoppingCart className="h-10 w-10 text-gray-400 mb-3" />
                    <h3 className="text-base font-medium text-gray-600 mb-1">
                      {locale === "ar"
                        ? "عربة التسوق فارغة"
                        : "Your cart is empty"}
                    </h3>
                    <p className="text-xs text-gray-400 max-w-xs">
                      {locale === "ar"
                        ? "ابدأ التسوق لإضافة عناصر إلى عربة التسوق الخاصة بك"
                        : "Start shopping to add items to your cart"}
                    </p>
                  </motion.div>
                ) : (
                  <ul className="space-y-3">
                    {cartItems.map((item) => {
                      const productName = !item?.name
                        ? "Product"
                        : typeof item.name === "string"
                        ? item.name
                        : isRTL
                        ? item.name.ar || item.name.en || "Product"
                        : item.name?.en || item.name?.ar || "Product";

                      // Determine the image URL safely
                      const imageUrl =
                        typeof item.image === "string"
                          ? item.image
                          : item.image?.url || "/flocally-assets/headset.jpg";

                      return (
                        <motion.li
                          key={`${item.productId}-${
                            item.variantId || "default"
                          }`}
                          layout
                          initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 30,
                          }}
                          className="flex gap-3 border-b pb-3 last:border-0"
                        >
                          <div className="relative w-16 h-16 flex-shrink-0">
                            <Image
                              src={imageUrl}
                              alt={productName}
                              fill
                              className="object-cover rounded-md border border-gray-200"
                              priority
                            />
                          </div>

                          <div className="flex-1 flex flex-col">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="text-sm font-medium text-black">
                                  {productName}
                                </h3>
                                {item.sku && (
                                  <p className="text-xs text-gray-500">
                                    SKU: {item.sku}
                                  </p>
                                )}

                                {item.comparePrice !== undefined &&
                                  item.finalPrice !== undefined &&
                                  item.comparePrice > item.finalPrice && (
                                    <p className="text-xs text-[rgb(249,130,47)]">
                                      {locale === "ar" ? "توفير: " : "Save: "}
                                      EGP
                                      {(
                                        (item.comparePrice - item.finalPrice) *
                                        item.quantity
                                      ).toFixed(2)}
                                    </p>
                                  )}
                              </div>

                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  handleRemoveItem(
                                    item.productId,
                                    item.variantId
                                  )
                                }
                                className="h-6 w-6 text-gray-500 hover:text-[rgb(249,130,47)]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>

                            <div className="mt-auto flex items-center justify-between">
                              <div className="flex items-center border border-gray-200 rounded-md">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-7 w-7 text-[rgb(249,130,47)]"
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      item.productId,
                                      item.variantId,
                                      item.quantity - 1
                                    )
                                  }
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="px-1 text-xs font-medium w-6 text-center">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-7 w-7 text-[rgb(249,130,47)]"
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      item.productId,
                                      item.variantId,
                                      item.quantity + 1
                                    )
                                  }
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>

                              <div className="text-right">
                                <p className="text-sm font-medium text-black">
                                  EGP{" "}
                                  {(
                                    (item.finalPrice ?? 0) * item.quantity
                                  ).toFixed(2)}
                                </p>
                                {item.comparePrice !== undefined &&
                                  item.finalPrice !== undefined &&
                                  item.comparePrice > item.finalPrice && (
                                    <p className="text-xs text-gray-400 line-through">
                                      EGP{" "}
                                      {(
                                        item.comparePrice * item.quantity
                                      ).toFixed(2)}
                                    </p>
                                  )}
                              </div>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ul>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t pt-3">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-gray-600">
                    {locale === "ar" ? "المجموع الفرعي" : "Subtotal"}
                  </span>
                  <span className="text-base font-semibold text-black">
                    EGP {totalPrice.toFixed(2)}
                  </span>
                </div>

                <Button
                  onClick={() => {
                    handelCheckOut();
                  }}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full text-white h-9 bg-[rgb(249,130,47)] hover:bg-[rgb(220,110,35)] hover:text-white transition-colors text-sm"
                  )}
                >
                  {locale === "ar" ? "إتمام الطلب" : "Checkout"}
                </Button>

                <div className="mt-2 text-center">
                  <p className="text-xs text-gray-500">
                    {locale === "ar" ? "أو" : "or"}{" "}
                    <button
                      onClick={() => setOpen(false)}
                      className="text-[rgb(249,130,47)] hover:text-[rgb(220,110,35)] font-medium"
                    >
                      {locale === "ar" ? "مواصلة التسوق" : "Continue Shopping"}
                    </button>
                  </p>
                </div>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {openLoginModal && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex justify-center p-2">
          <div className="rounded-lg w-full max-w-2xl relative  overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => setOpenLoginModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>

            <LoginForm
              onClose={() => {
                setOpenLoginModal(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
