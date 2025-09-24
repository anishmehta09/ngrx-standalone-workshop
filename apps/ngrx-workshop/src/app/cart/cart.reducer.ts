import { CartItem } from "@angular-monorepo/api-interfaces";
import { createReducer, on } from "@ngrx/store";
import { cartActions } from "./actions";

export const CART_FEATURE_KEY = 'cart';

export interface CartState {
 cartItems?: CartItem[]
}

export const initialState: CartState = {
    cartItems: []
};

export const cartReducer = createReducer(
    initialState,
    on(cartActions.addToCartClicked, (state, { productId }) => {
        console.log('in effect')
        const cloneCartItems = state.cartItems ? [...state.cartItems] : [];
        const itemIndex = cloneCartItems.findIndex(item => item.productId === productId);
        if (itemIndex > -1) {
            cloneCartItems[itemIndex] = {
                ...cloneCartItems[itemIndex],
                quantity: cloneCartItems[itemIndex].quantity + 1
            }
        } else {
            cloneCartItems.push({ productId, quantity: 1 });
        }
        return { ...state, cartItems: cloneCartItems };
    }))
