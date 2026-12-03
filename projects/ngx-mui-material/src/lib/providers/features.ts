import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  CSP_NONCE,
  Injector,
  PLATFORM_ID,
  computed,
  inject,
  runInInjectionContext,
} from '@angular/core';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import CssBaseline, { type CssBaselineProps } from '@mui/material/CssBaseline';
import { ThemeProvider, type Theme } from '@mui/material/styles';
import { reactProvider } from 'ngx-react-interop';
import {
  ColorSchemeBridge,
  MUI_COLOR_SCHEME,
  createColorSchemeState,
} from '../theme/inject-color-scheme';
import { MUI_THEME } from '../theme/mui-theme-token';
import { MUI_FEATURE_ORDER, ɵmuiFeature, type MuiFeature } from './mui-feature';

/**
 * Sets the MUI theme. Pass a theme, or a function that returns one: it runs in an injection context
 * and is re-evaluated when signals it reads change (for example a dark-mode signal), without
 * remounting the components.
 *
 * @param theme - a theme from `createTheme()`, or a function returning it.
 * @returns a feature for `provideMui()` / `provideMuiScope()`.
 *
 * @example
 * ```ts
 * provideMui(withMuiTheme(() => (inject(Settings).dark() ? darkTheme : lightTheme)));
 * ```
 */
export function withMuiTheme(theme: Theme | (() => Theme)): MuiFeature {
  const factory = typeof theme === 'function' ? theme : () => theme;
  return ɵmuiFeature(
    'theme',
    MUI_FEATURE_ORDER.theme,
    [
      reactProvider(ThemeProvider, () => ({ theme: inject(MUI_THEME)() })),
      reactProvider(ColorSchemeBridge, () => ({ state: inject(MUI_COLOR_SCHEME) })),
    ],
    [
      { provide: MUI_COLOR_SCHEME, useFactory: createColorSchemeState },
      {
        provide: MUI_THEME,
        useFactory: () => {
          const injector = inject(Injector);
          return computed(() => runInInjectionContext(injector, factory));
        },
      },
    ],
  );
}

/**
 * Adds MUI's `CssBaseline` (normalized global styles, theme background and typography). It always
 * sits inside the theme, whatever the order of the features.
 *
 * @param props - `CssBaseline` props, such as `enableColorScheme`.
 * @returns a feature for `provideMui()`.
 */
export function withCssBaseline(props: Omit<CssBaselineProps, 'children'> = {}): MuiFeature {
  return ɵmuiFeature('css-baseline', MUI_FEATURE_ORDER.cssBaseline, [
    reactProvider(CssBaseline, props),
  ]);
}

/** Options of {@link withStyledEngine}. */
export interface MuiStyledEngineOptions {
  /**
   * Insert MUI's styles at the start of `<head>`, so the app's own styles (Angular component
   * styles, global CSS) override them without `!important`.
   */
  readonly injectFirst?: boolean;
  /** Emotion cache key, the prefix of generated class names. Default `'mui'`. */
  readonly key?: string;
}

/**
 * Configures the Emotion cache MUI uses for its styles: insertion point and the Content Security
 * Policy nonce, taken from Angular's `CSP_NONCE` when it is provided.
 *
 * @param options - insertion point and cache key.
 * @returns a feature for `provideMui()`.
 */
export function withStyledEngine(options: MuiStyledEngineOptions = {}): MuiFeature {
  return ɵmuiFeature('styled-engine', MUI_FEATURE_ORDER.styledEngine, [
    reactProvider(CacheProvider, () => {
      const nonce = inject(CSP_NONCE, { optional: true }) ?? undefined;
      // On the server styles are collected by the SSR renderer, not inserted into <head>.
      const browser = isPlatformBrowser(inject(PLATFORM_ID));
      const insertionPoint =
        options.injectFirst && browser ? insertionPointOf(inject(DOCUMENT)) : undefined;
      const cache = createCache({ key: options.key ?? 'mui', nonce, insertionPoint });
      // Emotion inserts global styles (CssBaseline, GlobalStyles) before the first tag of the cache,
      // or at the end of <head> when there is none yet: give the cache its first tag right here.
      if (insertionPoint) cache.sheet.insert(':root{}');
      return { value: cache };
    }),
  ]);
}

/**
 * The element MUI styles are inserted after: a `<meta name="mui-insertion-point">` at the start of
 * `<head>` (created once). Emotion's `prepend` does not apply to global styles; an insertion point
 * applies to all of them.
 */
function insertionPointOf(document: Document): HTMLElement {
  const existing = document.head.querySelector<HTMLElement>('meta[name="mui-insertion-point"]');
  if (existing) return existing;
  const point = document.createElement('meta');
  point.setAttribute('name', 'mui-insertion-point');
  document.head.insertBefore(point, document.head.firstChild);
  return point;
}
