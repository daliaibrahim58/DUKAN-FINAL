"use client";
import React from "react";
import Image from "next/image";
import { HomeSection, BannerConfig } from "@/types/home-sections";
import { Link } from "@/i18n/routing";

interface BannerSectionProps {
  section: HomeSection;
  locale: string;
}

export function BannerSection({ section, locale }: BannerSectionProps) {
  const config = (section.config as BannerConfig) || {};
  const item = section.items?.[0];

  if (!item) return null;

  const containerClass = config.fullWidth ? "w-full" : "container mx-auto px-0";
  const heightStyle = config.height
    ? { height: config.height }
    : {
        height: "180px",
        minHeight: "180px",
      };

  // عدد مرات تكرار الصور لعمل scroll سلس
  const repeatCount = 3; // ضعها 2 أو 3 حسب عدد الصور وطول البانر

  return (
    <section className={`${containerClass} py-0 relative top-[70%]`}>
      {/* Banner Container */}
      <div
        className="relative overflow-hidden w-full h-[60px] sm:h-[100px] lg:h-[140px]"
        style={config.height ? { height: config.height } : undefined}
      >
        <Link
          href={item.linkUrl || "#"}
          className="block w-full h-full relative"
        >
          {/* Marquee Container */}
          <div className="marquee-container absolute top-0 left-0  h-full overflow-hidden">
            <div className="marquee flex w-max">
              {[...Array(repeatCount)].map((_, repeatIdx) =>
                section.items.map((imgItem, idx) => (
                  <Image
                    key={`${repeatIdx}-${idx}`}
                    src={imgItem.imageUrl}
                    alt={imgItem.altText || imgItem.title || "Banner"}
                    width={1200}
                    height={40}
                    className=" object-contain h-[30px] sm:h-[40px] md:h-[55px] lg:h-[70px] w-auto"
                    priority={idx < 4}
                  />
                )),
              )}
            </div>
          </div>

          {/* Overlay */}
          {config.overlay && (
            <div
              className="absolute inset-0 bg-black pointer-events-none"
              style={{ opacity: config.overlayOpacity || 0.3 }}
            />
          )}

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center text-white px-4 max-w-4xl">
              {item.title && (
                <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                  {item.title}
                </h2>
              )}
              {item.description && (
                <p className="text-lg md:text-xl mb-6 drop-shadow-lg">
                  {item.description}
                </p>
              )}
              {item.linkUrl && (
                <div className="mt-6">
                  <span className="inline-block bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors text-lg font-semibold">
                    {section.linkText ||
                      (locale === "ar" ? "اكتشف الآن" : "Discover Now")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Link>
      </div>

      {/* Marquee Animation CSS */}
      <style jsx>{`
        .marquee {
          display: flex;
          animation: bannerScroll 15s linear infinite;
        }

        @keyframes bannerScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .marquee-container:hover .marquee {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
