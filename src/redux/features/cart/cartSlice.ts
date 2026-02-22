import { Offer } from "@/types/offer";
import { Product } from "@/types/product";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductImage } from "@/types/product";
import { MultiLanguageFieldType } from "@/types/product";

export interface CartItem {
  productId: string;
  variantId?: string;
  sku?: string;
  name: string | MultiLanguageFieldType;
  image: string | ProductImage;
  productType?: string; // Normal, Fragile, etc.
  quantity: number;
  comparePrice?: number;
  finalPrice?: number;
  discountValue?: number;
  discountPercentage?: number;
  discountAriaLabel?: string;
  productOffer?: Product;
  productSlug?: string;
  appliedOffer?: {
    id: string;
    name: {
      en: string;
      ar: string;
    };
    discountPercentage: number;
  };
}
export interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
}
const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};
const saveCartToLocalStorage = (cart: CartState) => {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Failed to save cart to local storage:", error);
  }
};

export const loadCartFromLocalStorage = (): CartState => {
  try {
    const cartData = localStorage.getItem("cart");
    if (cartData) {
      return JSON.parse(cartData);
    }
  } catch (error) {
    console.error("Failed to load cart from local storage:", error);
  }
  return initialState;
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItemToCart(state, action: PayloadAction<CartItem>) {
      const newItem = action.payload;
      const existingItem = state.items.find(
        (item) =>
          item.productId === newItem.productId &&
          item.variantId === newItem.variantId
      );
      if (existingItem) {
        existingItem.quantity += newItem.quantity;
      } else {
        state.items.push(newItem);
      }
      state.totalQuantity += newItem.quantity;
      state.totalPrice += newItem.finalPrice ?? 0 * newItem.quantity;
      saveCartToLocalStorage(state);
    },
    removeItemFromCart(
      state,
      action: PayloadAction<{ productId: string; variantId?: string }>
    ) {
      const { productId, variantId } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (existingIndex !== -1) {
        const existingItem = state.items[existingIndex];
        state.totalQuantity -= existingItem.quantity;
        state.totalPrice -=
          existingItem.finalPrice ?? 0 * existingItem.quantity;
        state.items.splice(existingIndex, 1);
      }
      saveCartToLocalStorage(state);
    },
    updateItemQuantity(
      state,
      action: PayloadAction<{
        productId: string;
        variantId?: string;
        quantity: number;
      }>
    ) {
      const { productId, variantId, quantity } = action.payload;
      const existingItem = state.items.find(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (existingItem) {
        state.totalQuantity += quantity - existingItem.quantity;
        state.totalPrice +=
          (quantity - existingItem.quantity) * (existingItem?.finalPrice ?? 0);
        existingItem.quantity = quantity;
      }
      saveCartToLocalStorage(state);
    },
    setCartItems(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
      state.totalQuantity = action.payload.reduce(
        (total, item) => total + item.quantity,
        0
      );
      state.totalPrice = action.payload.reduce(
        (total, item) => total + (item.finalPrice ?? 0) * item.quantity,
        0
      );
      saveCartToLocalStorage(state);
    },

    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      saveCartToLocalStorage(state);
    },
  },
});

export const {
  addItemToCart,
  removeItemFromCart,
  updateItemQuantity,
  setCartItems,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
