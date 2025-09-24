import {  createActionGroup, props } from "@ngrx/store";

export const cartActions = createActionGroup({
    source: 'Cart',
    events: {
        addToCartClicked: props<{ productId: string }>(),
        removeFromCart: props<{ productId: string }>(),
    }
});