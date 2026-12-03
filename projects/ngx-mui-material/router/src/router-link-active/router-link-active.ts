import { Directive, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, type IsActiveMatchOptions } from '@angular/router';
import { contributeReactProps } from 'ngx-react-interop';
import { filter, scan } from 'rxjs';
import { MuiRouterLink } from '../router-link/router-link';

const EXACT: IsActiveMatchOptions = {
  paths: 'exact',
  queryParams: 'exact',
  fragment: 'ignored',
  matrixParams: 'ignored',
};
const SUBSET: IsActiveMatchOptions = {
  paths: 'subset',
  queryParams: 'subset',
  fragment: 'ignored',
  matrixParams: 'ignored',
};

/**
 * Marks a `muiRouterLink` as active while the router URL matches its target: the component gets
 * `aria-current="page"` and, with the value `selected`, its `selected` prop (the `Mui-selected`
 * state of list items, menu items and tabs).
 *
 * @example
 * ```html
 * <mui-list-item-button muiRouterLink="/inbox" muiRouterLinkActive="selected">Inbox</mui-list-item-button>
 * ```
 */
@Directive({ selector: '[muiRouterLinkActive]' })
export class MuiRouterLinkActive {
  private readonly router = inject(Router);
  private readonly link = inject(MuiRouterLink, { self: true });

  /** `selected` also sets the component's `selected` prop; empty sets only `aria-current`. */
  readonly muiRouterLinkActive = input<'' | 'selected'>('');
  /**
   * How the URL must match: `{ exact: true }` for the same URL, otherwise a prefix (like
   * `routerLinkActiveOptions`), or full `IsActiveMatchOptions`.
   */
  readonly muiRouterLinkActiveOptions = input<{ exact: boolean } | IsActiveMatchOptions>({
    exact: false,
  });

  /** Counts the finished routings: a new number, not a timestamp, so no two events look equal. */
  private readonly navigated = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      scan((count) => count + 1, 0),
    ),
    { initialValue: 0 },
  );

  /** Whether the router URL matches the target of the link. */
  readonly isActive = computed(() => {
    this.navigated();
    const tree = this.link.urlTree();
    if (!tree) return false;
    const options = this.muiRouterLinkActiveOptions();
    return this.router.isActive(
      tree,
      'exact' in options ? (options.exact ? EXACT : SUBSET) : options,
    );
  });

  constructor() {
    contributeReactProps<Record<string, unknown>>(() => {
      if (!this.isActive()) return {};
      return {
        'aria-current': 'page',
        ...(this.muiRouterLinkActive() === 'selected' ? { selected: true } : {}),
      };
    });
  }
}
