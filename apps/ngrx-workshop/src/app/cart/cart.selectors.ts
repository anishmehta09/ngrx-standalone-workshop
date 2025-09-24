import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CART_FEATURE_KEY, CartState } from "./cart.reducer";

export const cartFeature = createFeatureSelector<CartState>(CART_FEATURE_KEY);

export const selectCartItems = createSelector(
    cartFeature,
    (state) => state.cartItems
)

export const selectCartItemCount = createSelector(
    selectCartItems,
    (cartItems) => {
        console.log('Calculating cart item count from', cartItems);
        return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0}
)