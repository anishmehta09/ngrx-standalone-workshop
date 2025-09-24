import { createAction, createActionGroup, props } from "@ngrx/store";
import { ProductModel } from "../../model/product";
import { single } from "rxjs";

export const productOpened = createAction("[Product List Page] Opened");
// export const productsLoaded = createAction("[Product List Page] Loaded", props<{ products: ProductModel[] }>());
// export const productsLoadFailed = createAction("[Product List Page] Load Failed", props<{ error: string }>());

export const productAPIActionGroup = createActionGroup({
  source: "Product API",
  events: {
    Loaded: props<{ products: ProductModel[] }>(),
    "Load Failed": props<{ error: string }>(),
    singleProductLoadedSuccess: props<{ product: ProductModel }>(),
    singleProductLoadedFailure: props<{ error: string }>(),
  },
});
