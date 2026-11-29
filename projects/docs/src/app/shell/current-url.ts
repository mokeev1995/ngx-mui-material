import { Location } from '@angular/common';
import { inject, type Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

/**
 * The URL of the current page (`/components?q=1`), as a signal. It starts with the browser's
 * location, not with the router's `/` before the first navigation ends, so the first (hydrated)
 * render matches the prerendered page.
 */
export function injectCurrentUrl(): Signal<string> {
  const router = inject(Router);
  const initial = inject(Location).path() || '/';
  return toSignal(
    router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: initial.startsWith('/') ? initial : `/${initial}` },
  );
}
