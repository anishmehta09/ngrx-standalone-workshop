import { createAction, createActionGroup, props } from "@ngrx/store";
import { ProductModel } from "../../model/product";

export const productDetailsOpened = createAction(
  "[Product Details Page] Opened",
);
