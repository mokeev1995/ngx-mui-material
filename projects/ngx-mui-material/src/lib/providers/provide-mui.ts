import { makeEnvironmentProviders, type EnvironmentProviders } from '@angular/core';
import { provideReactInterop, provideReactScope, withReactProviders } from 'ngx-react-interop';
import type { MuiFeature } from './mui-feature';

function sorted(features: readonly MuiFeature[]): MuiFeature[] {
  return [...features].sort((a, b) => a.ɵorder - b.ɵorder);
}

/**
 * Sets up MUI for the application: the shared React tree of `ngx-react-interop` wrapped into the
 * React providers of the given features (theme, CSS baseline, styled engine, localization …).
 * Call it once in `app.config.ts`.
 *
 * @param features - `withMuiTheme()`, `withCssBaseline()`, `withStyledEngine()`, … in any order.
 * @returns environment providers.
 *
 * @example
 * ```ts
 * export const appConfig: ApplicationConfig = {
 *   providers: [provideMui(withMuiTheme(theme), withCssBaseline())],
 * };
 * ```
 */
export function provideMui(...features: readonly MuiFeature[]): EnvironmentProviders {
  const ordered = sorted(features);
  return makeEnvironmentProviders([
    provideReactInterop(withReactProviders(...ordered.flatMap((feature) => feature.ɵreact))),
    ...ordered.flatMap((feature) => feature.ɵproviders),
  ]);
}

/**
 * Overrides MUI features for part of the application, usually in a lazy route's `providers`
 * (for example another theme). Components in that environment see the nested React providers.
 *
 * @param features - features to apply in this scope.
 * @returns environment providers for a route or a child environment injector.
 *
 * @example
 * ```ts
 * { path: 'admin', providers: [provideMuiScope(withMuiTheme(darkTheme))], loadComponent: … }
 * ```
 */
export function provideMuiScope(...features: readonly MuiFeature[]): EnvironmentProviders {
  const ordered = sorted(features);
  return makeEnvironmentProviders([
    provideReactScope(...ordered.flatMap((feature) => feature.ɵreact)),
    ...ordered.flatMap((feature) => feature.ɵproviders),
  ]);
}
