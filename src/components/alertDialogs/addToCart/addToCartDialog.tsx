"use client";

import {
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import React from "react";
import Checkmark from "./Checkmark";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useLocale } from "next-intl";

function AddToCartDialog({
  isRTL,
  productName,
}: {
  isRTL: boolean;
  productName: string;
}) {
  const router = useRouter();
  const locale = useLocale();

  return (
    <AlertDialogContent
      className="
        flex flex-col items-center justify-center 
       w-[95%] max-w-[620px] md:max-w-[720px]
        h-auto rounded-2xl
      "
    >
      <AlertDialogHeader className="flex flex-col  items-center text-center gap-4">
        <AlertDialogTitle>
          <Checkmark />
        </AlertDialogTitle>

        {/* Logo */}
        <div className="w-40 md:w-52 h-14 md:h-16 -mt-2 md:-mt-4">
          <Image
            src="/Hero/logo.jpg"
            alt={locale === "ar" ? "دكان عبدالعزيز" : "Dokan Abdelazez"}
            width={300}
            height={120}
            className="object-contain w-full h-full"
            priority
          />
        </div>

        {/* Text */}
        <AlertDialogDescription
          className={`
            text-lg md:text-xl font-semibold text-gray-800
            ${isRTL ? "text-right" : "text-left"}
          `}
        >
          {isRTL
            ? `تم إضافة ${productName} إلى السلة`
            : `${productName} added to cart`}
        </AlertDialogDescription>
      </AlertDialogHeader>

      {/* Footer Buttons */}
      <AlertDialogFooter className="flex justify-center! gap-4 mt-4 w-full">
        <AlertDialogCancel
          onClick={() => router.push(`/${isRTL ? "ar" : "en"}/checkout`)}
          className="
            bg-[rgb(249,130,47)] hover:bg-[rgb(210,95,28)] 
            text-white rounded-full px-8 py-2 text-base font-bold
            transition-colors duration-200 border-none
          "
        >
          {isRTL ? "إتمام الشراء" : "Checkout"}
        </AlertDialogCancel>

        <AlertDialogCancel
          className="
            border border-black hover:bg-[rgb(249,130,47)] hover:text-white
            rounded-full px-8 py-2 text-base font-bold transition-colors duration-200
          "
        >
          {isRTL ? "إغلاق" : "Close"}
        </AlertDialogCancel>
      </AlertDialogFooter>
    </AlertDialogContent>
  );
}

export default AddToCartDialog;
