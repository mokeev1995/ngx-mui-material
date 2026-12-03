import { InjectionToken, inject, signal, type Signal } from '@angular/core';
import { useColorScheme } from '@mui/material/styles';
import { useEffect, type ReactNode } from 'react';

/** A mode of a MUI theme with color schemes. */
export type MuiColorMode = 'light' | 'dark' | 'system';

/** The color scheme of the MUI theme: the Angular counterpart of MUI's `useColorScheme`. */
export interface MuiColorScheme {
  /** The selected mode, `undefined` while the theme has no color schemes (or before the first render). */
  readonly mode: Signal<MuiColorMode | undefined>;
  /** The mode of the operating system (`light` or `dark`). */
  readonly systemMode: Signal<'light' | 'dark' | undefined>;
  /** The color scheme in use, for example `light` or `dark`. */
  readonly colorScheme: Signal<string | undefined>;
  /** Selects a mode. It does nothing for a theme without color schemes. */
  setMode(mode: MuiColorMode | null): void;
}

interface State {
  readonly scheme: MuiColorScheme;
  /** Fills the signals from React. */
  update(value: ReactColorScheme): void;
}

interface ReactColorScheme {
  mode?: MuiColorMode | undefined;
  systemMode?: 'light' | 'dark' | undefined;
  colorScheme?: string | undefined;
  setMode?: (mode: MuiColorMode | null) => void;
}

/** @internal */
export const MUI_COLOR_SCHEME = new InjectionToken<State>('MUI_COLOR_SCHEME');

/** Creates the state shared by the Angular side and the React bridge of `withMuiTheme()`. @internal */
export function createColorSchemeState(): State {
  const mode = signal<MuiColorMode | undefined>(undefined);
  const systemMode = signal<'light' | 'dark' | undefined>(undefined);
  const colorScheme = signal<string | undefined>(undefined);
  let setter: ((mode: MuiColorMode | null) => void) | undefined;
  return {
    scheme: {
      mode: mode.asReadonly(),
      systemMode: systemMode.asReadonly(),
      colorScheme: colorScheme.asReadonly(),
      setMode: (value) => setter?.(value),
    },
    update(value) {
      mode.set(value.mode);
      systemMode.set(value.systemMode);
      colorScheme.set(value.colorScheme);
      setter = value.setMode;
    },
  };
}

/**
 * Copies MUI's `useColorScheme()` into the signals. It renders inside the theme, so it sees the
 * theme's color schemes. @internal
 */
export function ColorSchemeBridge({
  state,
  children,
}: {
  state: State;
  children?: ReactNode;
}): ReactNode {
  const { mode, systemMode, colorScheme, setMode } = useColorScheme();
  useEffect(() => {
    state.update({ mode, systemMode, colorScheme, setMode });
  }, [state, mode, systemMode, colorScheme, setMode]);
  return children;
}

const unavailable = createColorSchemeState().scheme;

/**
 * The color scheme of the MUI theme as signals, with `setMode`: the Angular counterpart of MUI's
 * `useColorScheme`. It needs a theme with `colorSchemes` and `cssVariables` (see `withMuiTheme()`);
 * with any other theme `mode` stays `undefined`.
 *
 * @returns the mode signals and `setMode`.
 *
 * @example
 * ```ts
 * readonly scheme = injectColorScheme();
 * // template: <mui-button (click)="scheme.setMode('dark')">Dark</mui-button>
 * ```
 */
export function injectColorScheme(): MuiColorScheme {
  return inject(MUI_COLOR_SCHEME, { optional: true })?.scheme ?? unavailable;
}
