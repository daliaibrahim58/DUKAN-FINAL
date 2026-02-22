import z from "zod";

export const appliedOfferSchema = z.object({
  id: z.string(),
  name: z.string(),
});

export const orderItemSchema = z.object({
  productId: z.string(),
  variantId: z.string().optional().nullable(),
  sku: z.string(),
  name: z.string(),
  image: z.string(),
  productType: z.string(),
  quantity: z.number(),
  price: z.number(),
  comparePrice: z.number().optional().nullable(),
  appliedOffer: appliedOfferSchema.optional().nullable(),
});

export const shippingLocationSchema = z.object({
  _id: z.string(),
  name: z.string(),
});

export const orderSchema = z.object({
  items: z.array(orderItemSchema),
  status: z.string(),
  subtotal: z.number(),
  discount: z.number(),
  total: z.number(),
  isPaid: z.boolean(),
  customer_email: z.string().email(),
  customer_firstName: z.string(),
  customer_lastName: z.string(),
  customer_phone: z.string(),
  shipping_address: z.string(),
  shipping_city: shippingLocationSchema,
  shipping_zone: shippingLocationSchema.optional(),
  shipping_district: shippingLocationSchema.optional(),
  shipping_cost: z.number(),
  paymentMethod: z.string(),
  notes: z.string().optional(),
  userId: z.string().nullable().optional(),
});
export type Order = z.infer<typeof orderSchema>;
export type OrderItem = z.infer<typeof orderItemSchema>;
export type ShippingLocation = z.infer<typeof shippingLocationSchema>;