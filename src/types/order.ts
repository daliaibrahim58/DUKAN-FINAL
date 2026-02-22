export interface IOrder {
  // Items and pricing
  items: IOrderItem[];
  subtotal: number;
  discount: number;
  total: number;

  isPaid?: boolean; // Optional, use paymentStatus instead

  // Status and Payment
  status: string; // e.g., "pending"
  paymentMethod: string; // e.g., "card"
  paymentStatus: string; // e.g., "pending" <--- ADD THIS
  // isPaid: boolean; // You might derive this from paymentStatus, or remove it if paymentStatus is enough.

  // Customer Info
  customer: string; // <--- ADD THIS (The customer ID)
  customer_email: string;
  customer_firstName: string;
  customer_lastName: string;
  customer_phone: string;

  // Shipping
  shipping_address: string;
  shipping_city: string | {
    _id: string;
    name: string;
  };
  shipping_zone?: {
    _id: string;
    name: string;
  } | null;
  shipping_district?: {
    _id: string;
    name: string;
  } | null;
  shipping_cost?: number;
  shipping_method?: string; // Legacy field, might be deprecated

  // Metadata
  notes: string;
  _id: string;
  referenceNumber: string; // <--- ADD THIS (Crucial for payment tracking)
  createdAt: string; // <--- ADD THIS (ISO Date string)
  updatedAt: string; // <--- ADD THIS (ISO Date string)
  __v: number; // <--- ADD THIS (MongoDB version key)
}

export interface IOrderItem {
  productId: string;
  variantId?: string | null;
  sku: string;
  name: string;
  image: string;
  productType?: string; // Optional, might not be in all orders
  quantity: number;
  price: number;
  comparePrice?: number | null;
  appliedOffer?: {
    id: string;
    name: string;
  } | null;
}

// Payment info returned from backend
export interface IPaymentInfo {
  payment_url: string;
  special_reference: string | null;
}
