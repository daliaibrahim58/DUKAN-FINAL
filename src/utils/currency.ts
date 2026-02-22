/**
 * Currency utility functions for Egyptian Pound (EGP) formatting
 */

export const CURRENCY_CODE = "EGP" as const;
export const CURRENCY_SYMBOL = "EGP" as const;

/**
 * Format price with Egyptian Pound currency
 * @param price - The price to format
 * @param locale - The locale for formatting (ar for Arabic, en for English)
 * @returns Formatted price string
 */
export function formatEGP(price: number, locale: string = "en"): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency: CURRENCY_CODE,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

/**
 * Format price with simple EGP prefix/suffix
 * @param price - The price to format
 * @param locale - The locale for formatting (ar for Arabic, en for English)
 * @returns Formatted price string with EGP symbol
 */
export function formatEGPSimple(price: number, locale: string = "en"): string {
  const formattedNumber = price.toFixed(2);

  if (locale === "ar") {
    return `${formattedNumber} ج.م`; // Arabic: "Egyptian Pound"
  }

  return `EGP ${formattedNumber}`;
}

/**
 * Get currency symbol based on locale
 * @param locale - The locale (ar for Arabic, en for English)
 * @returns Currency symbol string
 */
export function getCurrencySymbol(locale: string = "en"): string {
  return locale === "ar" ? "ج.م" : "EGP";
}

/**
 * Convert USD to EGP (approximate conversion for legacy data)
 * @param usdAmount - Amount in USD
 * @returns Approximate amount in EGP
 */
export function usdToEGP(usdAmount: number): number {
  // Approximate conversion rate (should be updated with real-time rates in production)
  const USD_TO_EGP_RATE = 30.85;
  return usdAmount * USD_TO_EGP_RATE;
}
