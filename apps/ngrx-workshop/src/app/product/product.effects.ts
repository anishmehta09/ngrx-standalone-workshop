import { Injectable } from "@angular/core";
import { createEffect } from "@ngrx/effects";
import { concatLatestFrom } from "@ngrx/operators";
import { exhaustMap, of } from "rxjs";
import * as productListActions from "./product-list/actions";
import { Actions, ofType } from "@ngrx/effects";
import { ProductService } from "./product.service";
import { map, catchError, switchMap } from "rxjs/operators";
import { EMPTY } from "rxjs";
import { productOpened } from "./product-list/actions";
import { productDetailsOpened } from "./product-details/actions";
import { Store } from "@ngrx/store";
import { selectCurrentProductId } from "./product.selectors";

@Injectable({ providedIn: "root" })
export class ProductEffects {
  constructor(
    private actions$: Actions,
    private productService: ProductService,
    private store: Store,
  ) {}

  fetchProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(productOpened),
      exhaustMap(() => {
        console.log("Effect triggered");
        return this.productService.getProducts().pipe(
          map((products) =>
            productListActions.productAPIActionGroup.loaded({ products }),
          ),
          catchError(() =>
            of(
              productListActions.productAPIActionGroup.loadFailed({
                error: "Failed!",
              }),
            ),
          ),
        );
      }),
    ),
  );

  readonly fetchCurrentProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(productDetailsOpened),
      concatLatestFrom(() => this.store.select(selectCurrentProductId)),
      // Filter out undefined productId
      switchMap(([, productId]) => {
        if (typeof productId === "undefined") {
          return of(
            productListActions.productAPIActionGroup.singleProductLoadedFailure(
              { error: "No productId provided" },
            ),
          );
        }
        return this.productService.getProduct(productId).pipe(
          map((product) =>
            productListActions.productAPIActionGroup.singleProductLoadedSuccess(
              { product },
            ),
          ),
          catchError(() =>
            of(
              productListActions.productAPIActionGroup.singleProductLoadedFailure(
                { error: "Failed to load product" },
              ),
            ),
          ),
        );
      }),
    ),
  );
}
