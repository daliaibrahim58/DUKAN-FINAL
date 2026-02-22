import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/app/store';
import {
    addItemToWishlist,
    removeItemFromWishlist,
    toggleWishlistItem,
    clearWishlist,
    moveToCart,
    WishlistItem,
    loadWishlistFromLocalStorage,
    setWishlistItems
} from '@/redux/features/wishlist/wishlistSlice';
import { addItemToCart, CartItem } from '@/redux/features/cart/cartSlice';
import { useEffect } from 'react';

export const useWishlist = () => {
    const dispatch = useDispatch();
    const wishlist = useSelector((state: RootState) => state.wishlist);

    // Load wishlist from localStorage on mount
    useEffect(() => {
        const savedWishlist = loadWishlistFromLocalStorage();
        if (savedWishlist.items.length > 0) {
            dispatch(setWishlistItems(savedWishlist.items));
        }
    }, [dispatch]);

    const addToWishlist = (item: Omit<WishlistItem, 'addedAt'>) => {
        dispatch(addItemToWishlist(item));
    };

    const removeFromWishlist = (productId: string, variantId?: string) => {
        dispatch(removeItemFromWishlist({ productId, variantId }));
    };

    const toggleWishlist = (item: Omit<WishlistItem, 'addedAt'>) => {
        dispatch(toggleWishlistItem(item));
    };

    const isInWishlist = (productId: string, variantId?: string): boolean => {
        return wishlist.items.some(
            item => item.productId === productId && item.variantId === variantId
        );
    };

    const clearAllWishlist = () => {
        dispatch(clearWishlist());
    };

    const moveFromWishlistToCart = (productId: string, variantId?: string, quantity: number = 1) => {
        const wishlistItem = wishlist.items.find(
            item => item.productId === productId && item.variantId === variantId
        );

        if (wishlistItem) {
            // Add to cart
            const cartItem: CartItem = {
                productId: wishlistItem.productId,
                variantId: wishlistItem.variantId,
                sku: wishlistItem.sku,
                name: wishlistItem.name,
                image: wishlistItem.image,
                productType: wishlistItem.productType || "Normal",
                finalPrice: wishlistItem.finalPrice,
                comparePrice: wishlistItem.comparePrice,
                quantity: quantity,
            };
            dispatch(addItemToCart(cartItem));

            // Remove from wishlist
            dispatch(moveToCart({ productId, variantId }));
        }
    };

    const getWishlistItem = (productId: string, variantId?: string): WishlistItem | undefined => {
        return wishlist.items.find(
            item => item.productId === productId && item.variantId === variantId
        );
    };

    return {
        items: wishlist.items,
        totalItems: wishlist.totalItems,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearAllWishlist,
        moveFromWishlistToCart,
        getWishlistItem,
    };
};

export default useWishlist;
