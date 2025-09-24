import { bootstrapApplication } from "@angular/platform-browser";
import { AppComponent } from "./app/app.component";
import { provideRouter } from "@angular/router";
import { routes } from "./app/router/routes";
import { provideHttpClient } from "@angular/common/http";
import { provideAnimations } from "@angular/platform-browser/animations";
import { provideState, provideStore } from "@ngrx/store";
import { productsReducer } from "./app/product/product.reducer";
import { provideStoreDevtools } from "@ngrx/store-devtools";
import { provideEffects } from "@ngrx/effects";
import { ProductEffects } from "./app/product/product.effects";
import { errorEffects } from "./app/product/error.effects";
import { cartReducer, CART_FEATURE_KEY } from "./app/cart/cart.reducer";

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    provideStore({ product: productsReducer }),
    provideState(CART_FEATURE_KEY, cartReducer),
    provideStoreDevtools(),
    provideEffects(ProductEffects, { error: errorEffects }),
  ],
});
