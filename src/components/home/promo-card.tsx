"use client"

import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import { Link, Locale } from "@/i18n/routing"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { buttonVariants } from "../shared/button"

export default function PromoCards() {
  const locale = useLocale() as Locale
  const t = useTranslations()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      {/* PlayStation Controller Card */}
      <div className="bg-blue-100 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between">
        <div className={`${locale === "ar" ? "md:text-right" : "md:text-left"} text-center mb-4 md:mb-0`}>
          <h3 className="text-xl font-bold mb-3">{t("promo.title")}</h3>
          <p className="text-sm mb-4">{t("promo.description")}</p>
          <Link className={cn(buttonVariants({ variant: "outline", size: "sm" }))} href="/products?vendor=688b9319c51ce550ae4d7170">
            {t("promo.details")}
          </Link>
        </div>
        <div className={`${locale == 'ar' ? 'md:ms-auto' :'md:me-auto' } `}>
          <Image
            src="/flocally-assets/botanical collection-2.png"
            alt="PlayStation 5 Controller"
            width={250}
            height={150}
            className="object-contain rounded-md"
          />
        </div>
      </div>

      {/* Instant Camera Card */}
      <div className="bg-amber-100 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between">
        <div className={`${locale === "ar" ? "md:text-right" : "md:text-left"} text-center mb-4 md:mb-0`}>
          <h3 className="text-xl font-bold mb-3">{t("promo.cameras")}</h3>
          <p className="text-sm mb-4">{t("promo.photo")}</p>
          <Button variant="outline" size="sm">
            {t("promo.details")}
          </Button>
        </div>
        <div className={`${locale == 'ar' ? 'md:me-auto' :'md:ms-auto' } `}>
          <Image
            src="/retro-memories.png"
            alt="Instant Camera"
            width={200}
            height={150}
            className="object-contain rounded-md"
          />
        </div>
      </div>
    </div>
  )
}
