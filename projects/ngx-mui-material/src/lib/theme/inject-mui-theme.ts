import { inject, signal, type Signal } from '@angular/core';
import { createTheme, type Theme } from '@mui/material/styles';
import { MUI_THEME } from './mui-theme-token';

let defaultTheme: Signal<Theme> | undefined;

/**
 * The MUI theme that React components see here: the one from `withMuiTheme()` of the nearest
 * `provideMui()` / `provideMuiScope()`, or MUI's default theme. Use it in Angular code that needs
 * breakpoints, palette or spacing.
 *
 * @returns the theme, as a signal.
 *
 * @example
 * ```ts
 * readonly theme = injectMuiTheme();
 * readonly gap = computed(() => this.theme().spacing(2));
 * ```
 */
export function injectMuiTheme(): Signal<Theme> {
  return (
    inject(MUI_THEME, { optional: true }) ?? (defaultTheme ??= signal(createTheme()).asReadonly())
  );
}
