// import { GlobalState } from "./product.reducer";

import { productFeature } from "./product.reducer";

// export function selectProducts(state: GlobalState) {
//     return state.product.products;
// }

export const selectProducts = productFeature.selectProducts