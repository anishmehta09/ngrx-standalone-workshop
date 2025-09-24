import { createAction, createActionGroup, props } from "@ngrx/store";
import { ProductModel } from "../../model/product";

export const productOpened = createAction("[Product List Page] Opened");
// export const productsLoaded = createAction("[Product List Page] Loaded", props<{ products: ProductModel[] }>());
// export const productsLoadFailed = createAction("[Product List Page] Load Failed", props<{ error: string }>());

export const productAPIActionGroup = createActionGroup({
    source: 'Product API',
    events: {
        'Loaded': props<{ products: ProductModel[] }>(),
        'Load Failed': props<{ error: string }>()
    }
});