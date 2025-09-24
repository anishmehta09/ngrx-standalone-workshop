import { createFeature, createReducer, on } from "@ngrx/store";
import * as productListActions from "./product-list/actions";
import { ProductModel } from "../model/product";
import { data } from "@angular-monorepo/mock-data";
import { Product } from "@angular-monorepo/api-interfaces";

// export interface GlobalState {
//     product: ProductState;
// }

export interface ProductState {
  products: ProductModel[] | undefined;
}

const initState: ProductState = {
  products: undefined,
};

const newData: Product[] = [
  {
    id: "productId_1",
    price: 10.0,
    title: "AA book",
    url: "/assets/books/accounting-administration-books-267582.jpg",
    description:
      // tslint:disable-next-line:max-line-length
      "Kale chips next level eiusmod readymade cupidatat la croix. Cloud bread cardigan enim, keffiyeh bitters post-ironic nisi occupy 3 wolf moon velit chambray twee migas. Qui hashtag heirloom tousled direct trade flexitarian dreamcatcher dolore lumbersexual authentic magna health goth. Ugh cliche blog, messenger bag plaid do dolor shabby chic irure nostrud. Laboris cold-pressed consequat, lyft aliqua quinoa mumblecore tumeric esse dolor pariatur enim swag blue bottle. Irony kale chips venmo deserunt dolore jianbing organic echo park consequat officia in tbh tilde selfies messenger bag. Organic ullamco skateboard dreamcatcher cornhole snackwave fashion axe irony poke single-origin coffee elit.",
    rating: 5,
  },
];

const productsReducer = createReducer(
  initState,
  // on(productListActions.productOpened, (state) => ({
  //     ...state,
  //     products: [...newData]
  // })),
  on(productListActions.productAPIActionGroup.loadFailed, (state) => ({
    ...state,
    products: [],
  })),
  on(
    productListActions.productAPIActionGroup.loaded,
    (state, { products }) => ({
      ...state,
      products: [...products],
    }),
  ),
  on(
    productListActions.productAPIActionGroup.singleProductLoadedFailure,
    (state) => ({
      ...state,
      products: [],
    }),
  ),
  on(
    productListActions.productAPIActionGroup.singleProductLoadedSuccess,
    (state, { product }) => {
      const productsClone = state.products ? [...state.products] : [];
      const index = productsClone.findIndex(
        (p: ProductModel) => p.id === product.id,
      );
      if (index > -1) {
        productsClone[index] = product;
      } else {
        productsClone.push(product);
      }
      return { ...state, products: productsClone };
    },
  ),
);

export const productFeature = createFeature({
  name: "product",
  reducer: productsReducer,
});
