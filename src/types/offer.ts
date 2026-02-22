// ---------- Translations ----------
export interface TranslatedText {
  en: string;
  ar: string;
}

// ---------- Conditions ----------
export interface ProductInCartPayload {
  productIds: string[];
}

export interface DateRangePayload {
  start: string;
  end: string;
}

export type OfferConditionType = "PRODUCT_IN_CART" | "DATE_RANGE";

export interface OfferCondition {
  type: OfferConditionType;
  payload: ProductInCartPayload | DateRangePayload;
}

// ---------- Actions ----------
export type ActionType = "PERCENTAGE_DISCOUNT";

export interface PercentageDiscountPayload {
  percentage: number;
  maxDiscountAmount: number | null;
  target: "ORDER" | "SPECIFIC_PRODUCTS";
}

export interface OfferAction {
  type: ActionType;
  payload: PercentageDiscountPayload;
}

// ---------- Offer ----------
export interface Offer {
  _id: string;
  name: TranslatedText;
  description: TranslatedText;
  type: string;
  isActive: boolean;
  isDeleted: boolean;
  startAt: string;
  endAt: string;
  priority: number;
  conditionsOperator: "AND" | "OR";
  conditions: OfferCondition[];
  showOnProductCard: boolean;
  actions: OfferAction[];
  promoCode?: string;
  maxGlobalUsage: number;
  maxUsagePerCustomer: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// ---------- Responses (Corrected) ----------
export interface GetOfferResponse {
  offer: Offer;
}

export interface GetOffersResponse {
  offers: Offer[];
}
