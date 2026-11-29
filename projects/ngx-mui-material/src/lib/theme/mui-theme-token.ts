import { InjectionToken, type Signal } from '@angular/core';
import type { Theme } from '@mui/material/styles';

/** The MUI theme of the current environment injector, as a signal. Set by `withMuiTheme()`. @internal */
export const MUI_THEME = new InjectionToken<Signal<Theme>>('MUI_THEME');
