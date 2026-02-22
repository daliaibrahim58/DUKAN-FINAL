import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MultiLanguageFieldType } from "@/types/product";
import { ProductImage } from "@/types/product";
import { Product } from "@/types/product";
export interface WishlistItem {
  productId: string;
  variantId?: string;
  sku?: string;
  name: string | MultiLanguageFieldType;
  image: string | ProductImage;
  productType?: string; // Normal, Fragile, etc.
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
  addedAt: string; // ISO date string
  slug: string;
}

export interface WishlistState {
  items: WishlistItem[];
  totalItems: number;
}

const initialState: WishlistState = {
  items: [],
  totalItems: 0,
};

const saveWishlistToLocalStorage = (wishlist: WishlistState) => {
  try {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  } catch (error) {
    console.error("Failed to save wishlist to local storage:", error);
  }
};

export const loadWishlistFromLocalStorage = (): WishlistState => {
  try {
    const wishlistData = localStorage.getItem("wishlist");
    if (wishlistData) {
      return JSON.parse(wishlistData);
    }
  } catch (error) {
    console.error("Failed to load wishlist from local storage:", error);
  }
  return initialState;
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addItemToWishlist(
      state,
      action: PayloadAction<Omit<WishlistItem, "addedAt">>
    ) {
      const newItem = action.payload;
      const existingItem = state.items.find(
        (item) =>
          item.productId === newItem.productId &&
          item.variantId === newItem.variantId
      );

      if (!existingItem) {
        const wishlistItem: WishlistItem = {
          ...newItem,
          addedAt: new Date().toISOString(),
        };
        state.items.unshift(wishlistItem); // Add to beginning for recent-first order
        state.totalItems += 1;
        saveWishlistToLocalStorage(state);
      }
    },

    removeItemFromWishlist(
      state,
      action: PayloadAction<{ productId: string; variantId?: string }>
    ) {
      const { productId, variantId } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );

      if (existingIndex !== -1) {
        state.items.splice(existingIndex, 1);
        state.totalItems -= 1;
        saveWishlistToLocalStorage(state);
      }
    },

    toggleWishlistItem(
      state,
      action: PayloadAction<Omit<WishlistItem, "addedAt">>
    ) {
      const newItem = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.variantId === newItem.variantId
      );

      if (existingIndex !== -1) {
        // Remove if exists
        state.items.splice(existingIndex, 1);
        state.totalItems -= 1;
      } else {
        // Add if doesn't exist
        const wishlistItem: WishlistItem = {
          ...newItem,
          addedAt: new Date().toISOString(),
        };
        state.items.unshift(wishlistItem);
        state.totalItems += 1;
      }
      saveWishlistToLocalStorage(state);
    },

    setWishlistItems(state, action: PayloadAction<WishlistItem[]>) {
      state.items = action.payload;
      state.totalItems = action.payload.length;
      saveWishlistToLocalStorage(state);
    },

    clearWishlist(state) {
      state.items = [];
      state.totalItems = 0;
      saveWishlistToLocalStorage(state);
    },

    // Move item from wishlist to cart (useful when user adds to cart from wishlist)
    moveToCart(
      state,
      action: PayloadAction<{ productId: string; variantId?: string }>
    ) {
      const { productId, variantId } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );

      if (existingIndex !== -1) {
        state.items.splice(existingIndex, 1);
        state.totalItems -= 1;
        saveWishlistToLocalStorage(state);
      }
    },
  },
});

export const {
  addItemToWishlist,
  removeItemFromWishlist,
  toggleWishlistItem,
  setWishlistItems,
  clearWishlist,
  moveToCart,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
