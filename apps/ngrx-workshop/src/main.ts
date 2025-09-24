import { bootstrapApplication } from "@angular/platform-browser";
import { AppComponent } from "./app/app.component";
import { provideRouter } from "@angular/router";
import { routes } from "./app/router/routes";
import { provideHttpClient } from "@angular/common/http";
import { provideAnimations } from "@angular/platform-browser/animations";
import { provideState, provideStore } from "@ngrx/store";
import { provideStoreDevtools } from "@ngrx/store-devtools";
import { provideEffects } from "@ngrx/effects";
import { ProductEffects } from "./app/product/product.effects";
import { errorEffects } from "./app/product/error.effects";
import { cartReducer, CART_FEATURE_KEY } from "./app/cart/cart.reducer";
import {  provideRouterStore, routerReducer } from "@ngrx/router-store";
import { ROUTER_FEATURE_KEY } from "./app/router/router.selectors";
import { productFeature } from "./app/product/product.reducer";

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    // provideStore({ product: productsReducer }),
    provideStore(),

    provideState(CART_FEATURE_KEY, cartReducer),
    provideState(ROUTER_FEATURE_KEY, routerReducer),
    provideState(productFeature),
    provideRouterStore({stateKey: ROUTER_FEATURE_KEY}),
    provideStoreDevtools(),
    provideEffects(ProductEffects, { error: errorEffects }),
  ],
});
