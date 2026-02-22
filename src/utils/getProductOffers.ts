export function getFinalDiscount(product: any) {
  const appliedOffers = product?.appliedOffers ?? [];

  // لو المنتج مش موجود
  if (!product) {
    return {
      appliedOffer: null,
      discountValue: 0,
      discountPercentage: 0,
      finalPrice: 0,
    };
  }

  const comparePrice =
    product.pricing?.comparePrice ?? product.comparePrice ?? 0;

  const basePrice =
    product.pricing?.basePrice ?? product.basePrice ?? product.price ?? 0;

  // ===============================
  // Helper لتظبيط نسبة الخصم
  // ===============================
  const normalizePercentage = (value: number) => {
    if (value <= 0) return 0;
    if (value < 1) return 1; // أقل خصم يظهر 1%
    return Math.round(value); // بدون كسور
  };

  // ===============================
  // 1️⃣ خصم المنتج
  // ===============================
  const productDiscountValue = comparePrice - basePrice;

  const rawProductDiscountPercentage = comparePrice
    ? (productDiscountValue / comparePrice) * 100
    : 0;

  const productDiscountPercentage = normalizePercentage(
    rawProductDiscountPercentage
  );

  // ===============================
  // 2️⃣ خصم أعلى عرض
  // ===============================
  const highestOffer =
    appliedOffers.length > 0
      ? appliedOffers.reduce(
          (
            max: { discountPercentage: number },
            offer: { discountPercentage: number }
          ) => (offer.discountPercentage > max.discountPercentage ? offer : max)
        )
      : null;

  const rawOfferDiscountPercentage = highestOffer?.discountPercentage ?? 0;

  const offerDiscountPercentage = normalizePercentage(
    rawOfferDiscountPercentage
  );

  const offerDiscountValue = comparePrice
    ? (comparePrice * offerDiscountPercentage) / 100
    : 0;

  // ===============================
  // 3️⃣ اختيار أعلى خصم
  // ===============================
  const isOfferBetter = offerDiscountValue >= productDiscountValue;

  if (isOfferBetter && highestOffer) {
    return {
      appliedOffer: highestOffer,
      discountValue: offerDiscountValue,
      discountPercentage: offerDiscountPercentage,
      finalPrice: comparePrice - offerDiscountValue,
    };
  }

  return {
    appliedOffer: null,
    discountValue: productDiscountValue,
    discountPercentage: productDiscountPercentage,
    finalPrice: comparePrice - productDiscountValue,
  };
}
