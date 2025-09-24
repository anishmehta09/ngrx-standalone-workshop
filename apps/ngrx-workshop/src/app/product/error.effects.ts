import { inject } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { tap } from "rxjs";
import * as productListActions from "./product-list/actions";

export const errorEffects = createEffect((actions$ = inject(Actions), matSnack = inject(MatSnackBar)) => {
    return actions$.pipe(
        ofType(productListActions.productAPIActionGroup.loadFailed),
        tap((action: { error: string }) => {
            console.error('Error occurred:', action.error);
            matSnack.open(`Error: ${action.error}`, 'Close', { duration: 3000 });
            // Here you can integrate with a logging service if needed
        }))
}, { functional: true, dispatch: false });