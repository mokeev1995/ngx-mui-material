import type { Provider } from '@angular/core';
import type { ReactProviderDefinition } from 'ngx-react-interop';

/**
 * A configuration feature for `provideMui()` and `provideMuiScope()`, created by a `with*()` function.
 * Features are applied by `order`, not by argument order, so React providers always nest correctly
 * (styled engine → theme → CSS baseline → localization → …).
 */
export interface MuiFeature {
  /** Feature name, for diagnostics. */
  readonly ɵkind: string;
  /** Position of the feature's React providers, outermost first. */
  readonly ɵorder: number;
  /** React providers wrapping the shared React tree. */
  readonly ɵreact: readonly ReactProviderDefinition[];
  /** Angular providers of the feature. */
  readonly ɵproviders: readonly Provider[];
}

/** Order of the built-in features (gaps leave room for features of other entry points). @internal */
export const MUI_FEATURE_ORDER = {
  styledEngine: 0,
  theme: 10,
  cssBaseline: 20,
  localization: 30,
  forms: 100,
} as const;

/** Creates a feature. @internal */
export function ɵmuiFeature(
  kind: string,
  order: number,
  react: readonly ReactProviderDefinition[],
  providers: readonly Provider[] = [],
): MuiFeature {
  return { ɵkind: kind, ɵorder: order, ɵreact: react, ɵproviders: providers };
}
