import { inject, type Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, scan } from 'rxjs';

/**
 * Counts the finished routings of the router: a new number each time, so a signal that reads it
 * re-evaluates after every navigation (URL trees that depend on the current URL, active state).
 * Call it in an injection context.
 */
export function injectNavigationCount(): Signal<number> {
  return toSignal(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      scan((count) => count + 1, 0),
    ),
    { initialValue: 0 },
  );
}
