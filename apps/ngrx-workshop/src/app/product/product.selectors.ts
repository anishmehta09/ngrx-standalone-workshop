// import { GlobalState } from "./product.reducer";

import { createSelector } from "@ngrx/store";
import { selectRouteParam } from "../router/router.selectors";
import { productFeature } from "./product.reducer";

// export function selectProducts(state: GlobalState) {
//     return state.product.products;
// }

export const selectProducts = productFeature.selectProducts;

export const selectCurrentProductId = selectRouteParam("productId");

export const selectCurrentProduct = createSelector(
  selectProducts,
  selectCurrentProductId,
  (products, productId) => {
    return products?.find((product) => product.id === productId);
  },
);
