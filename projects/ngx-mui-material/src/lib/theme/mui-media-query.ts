import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  PLATFORM_ID,
  assertInInjectionContext,
  computed,
  effect,
  inject,
  signal,
  untracked,
  type Signal,
} from '@angular/core';
import type { Theme } from '@mui/material/styles';
import { injectMuiTheme } from './inject-mui-theme';

/**
 * Whether a CSS media query matches, as a signal: the Angular counterpart of MUI's
 * `useMediaQuery`. Pass a query, or a function of the MUI theme (its `breakpoints` helpers return
 * `@media …` strings; the prefix is removed); the query follows theme changes. On the server it is
 * `false`. The listener is removed when the injection context (component, service) is destroyed.
 *
 * @param query - a media query, or a function of the MUI theme returning one.
 * @returns `true` while the query matches.
 *
 * @example
 * ```ts
 * readonly fullScreen = muiMediaQuery((theme) => theme.breakpoints.down('md'));
 * ```
 */
export function muiMediaQuery(query: string | ((theme: Theme) => string)): Signal<boolean> {
  assertInInjectionContext(muiMediaQuery);
  const view = inject(DOCUMENT).defaultView;
  if (!isPlatformBrowser(inject(PLATFORM_ID)) || !view?.matchMedia) {
    return signal(false).asReadonly();
  }

  const theme = injectMuiTheme();
  const text = computed(() =>
    (typeof query === 'function' ? query(theme()) : query).replace(/^@media\s*/, ''),
  );
  const matches = signal(view.matchMedia(untracked(text)).matches);
  effect((onCleanup) => {
    const list = view.matchMedia(text());
    matches.set(list.matches);
    const listener = (event: { matches: boolean }) => matches.set(event.matches);
    list.addEventListener('change', listener);
    onCleanup(() => list.removeEventListener('change', listener));
  });
  return matches.asReadonly();
}
