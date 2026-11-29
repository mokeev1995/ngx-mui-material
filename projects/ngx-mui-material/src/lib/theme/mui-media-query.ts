import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  PLATFORM_ID,
  assertInInjectionContext,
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
 * `@media …` strings; the prefix is removed). On the server it is `false`. The listener is removed
 * when the injection context (component, service) is destroyed.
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
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return signal(false).asReadonly();

  const text = typeof query === 'function' ? untracked(() => query(injectMuiTheme()())) : query;
  const list = inject(DOCUMENT).defaultView?.matchMedia?.(text.replace(/^@media\s*/, ''));
  if (!list) return signal(false).asReadonly();

  const matches = signal(list.matches);
  const listener = (event: { matches: boolean }) => matches.set(event.matches);
  list.addEventListener('change', listener);
  inject(DestroyRef).onDestroy(() => list.removeEventListener('change', listener));
  return matches.asReadonly();
}
