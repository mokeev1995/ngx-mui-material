import { Injectable, computed, inject } from '@angular/core';
import { NgDocThemeService } from '@ng-doc/app/services/theme';
import type { Theme } from '@mui/material/styles';
import { muiMediaQuery } from 'ngx-mui-material';
import { DOCS_DARK_THEME, DOCS_LIGHT_THEME } from './mui-themes';

/**
 * The color scheme of the docs: NG-DOC's theme toggle (light, dark, or "auto" — the system
 * preference) drives the MUI theme of every demo.
 */
@Injectable({ providedIn: 'root' })
export class ColorScheme {
  private readonly ngDocTheme = inject(NgDocThemeService);
  private readonly systemDark = muiMediaQuery('(prefers-color-scheme: dark)');

  /** Whether the dark theme is shown. */
  readonly dark = computed(() => {
    const theme = this.ngDocTheme.theme();
    return theme === 'dark' || (theme === 'auto' && this.systemDark());
  });

  /** The MUI theme of the demos. */
  readonly muiTheme = computed<Theme>(() => (this.dark() ? DOCS_DARK_THEME : DOCS_LIGHT_THEME));
}
