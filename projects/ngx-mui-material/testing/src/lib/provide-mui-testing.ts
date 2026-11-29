import { makeEnvironmentProviders, type EnvironmentProviders } from '@angular/core';
import { ThemeProvider, createTheme, type Theme } from '@mui/material/styles';
import { provideMui, ɵmuiFeature, type MuiFeature } from 'ngx-mui-material';
import { reactProvider } from 'ngx-react-interop';
import { provideReactInteropTesting } from 'ngx-react-interop/testing';

/** Feature order: right inside the app theme. */
const TESTING_THEME_ORDER = 11;

/**
 * A copy of `theme` for tests: no transitions (MUI animates colors, collapses, dialogs) and no
 * ripple effects, so the DOM is final right after a render.
 *
 * @param theme - the theme to derive from.
 * @returns the testing theme.
 */
export function muiTestingTheme(theme: Theme): Theme {
  return createTheme(theme, {
    transitions: { create: () => 'none' },
    components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
  });
}

/**
 * `provideMui()` for unit tests: the given features plus a nested theme without transitions and
 * ripples (based on your theme), and the test mode of `ngx-react-interop` (`act()` environment,
 * StrictMode). Flush Angular and React with `flushReact()` from `ngx-react-interop/testing`.
 *
 * @param features - the same features as in the app, e.g. `withMuiTheme(theme)`.
 * @returns environment providers for `TestBed`.
 *
 * @example
 * ```ts
 * TestBed.configureTestingModule({ providers: [provideMuiTesting(withMuiTheme(theme))] });
 * const fixture = TestBed.createComponent(SaveForm);
 * await flushReact();
 * ```
 */
export function provideMuiTesting(...features: readonly MuiFeature[]): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideReactInteropTesting(),
    provideMui(
      ...features,
      ɵmuiFeature('testing', TESTING_THEME_ORDER, [
        reactProvider(ThemeProvider, { theme: (outer: Theme) => muiTestingTheme(outer) }),
      ]),
    ),
  ]);
}
