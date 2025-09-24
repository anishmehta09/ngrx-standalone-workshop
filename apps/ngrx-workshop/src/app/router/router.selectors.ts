import { MinimalRouterStateSnapshot, RouterReducerState, getRouterSelectors } from "@ngrx/router-store";
import { createFeature, createFeatureSelector } from "@ngrx/store";

export const ROUTER_FEATURE_KEY = 'router';

export const routerFeatureState = createFeatureSelector<RouterReducerState<MinimalRouterStateSnapshot>>(ROUTER_FEATURE_KEY);

export const selectRouteParam = getRouterSelectors(routerFeatureState).selectRouteParam;