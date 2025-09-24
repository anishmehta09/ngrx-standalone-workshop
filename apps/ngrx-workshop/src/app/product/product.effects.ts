import { Injectable } from "@angular/core";
import { createEffect } from "@ngrx/effects";
import { exhaustMap, of } from "rxjs";
import * as productListActions from "./product-list/actions";
import { Actions, ofType } from "@ngrx/effects";
import { ProductService } from "./product.service";
import { map, catchError } from "rxjs/operators";
import { EMPTY } from "rxjs";
import { productOpened } from "./product-list/actions";

@Injectable({providedIn: 'root' })
export class ProductEffects {
    constructor(
        private actions$: Actions,
        private productService: ProductService
    ) {}

    fetchProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(productOpened),
      exhaustMap(() => {
        console.log('Effect triggered');
        return this.productService.getProducts().pipe(
          map((products) => productListActions.productAPIActionGroup.loaded({ products })),
          catchError(() => of( productListActions.productAPIActionGroup.loadFailed({ error: 'Failed!' })))
        )
        }
      )
    )
);

}
