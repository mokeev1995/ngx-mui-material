import { Directive, computed, effect, inject, input, output, untracked } from '@angular/core';
import { Router, type IsActiveMatchOptions } from '@angular/router';
import { contributeReactProps } from 'ngx-react-interop';
import { injectNavigationCount } from '../internal/navigation-count';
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
 * `aria-current` (`page` by default) and, with the value `selected`, its `selected` prop (the
 * `Mui-selected` state of list items, menu items and tabs). The inputs follow Angular's
 * `RouterLinkActive`; the one difference is that it sets MUI props instead of CSS classes. It must
 * sit on the same element as `muiRouterLink`.
 *
 * @example
 * ```html
 * <mui-list-item-button muiRouterLink="/inbox" muiRouterLinkActive="selected">Inbox</mui-list-item-button>
 * ```
 *
 * @see https://angular.dev/api/router/RouterLinkActive
 */
@Directive({ selector: '[muiRouterLinkActive]' })
export class MuiRouterLinkActive {
  private readonly router = inject(Router);
  private readonly link = inject(MuiRouterLink, { self: true });
  private readonly navigated = injectNavigationCount();

  /** `selected` also sets the component's `selected` prop; empty sets only `aria-current`. */
  readonly muiRouterLinkActive = input<'' | 'selected'>('');
  /**
   * How the URL must match: `{ exact: true }` for the same URL, otherwise a prefix (like
   * `routerLinkActiveOptions`), or full `IsActiveMatchOptions`.
   */
  readonly muiRouterLinkActiveOptions = input<{ exact: boolean } | IsActiveMatchOptions>({
    exact: false,
  });
  /** The `aria-current` value of an active link; `false` leaves it out. */
  readonly ariaCurrentWhenActive = input<
    'page' | 'step' | 'location' | 'date' | 'time' | boolean | undefined
  >('page');
  /** Emits when the link becomes active or inactive. */
  readonly isActiveChange = output<boolean>();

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
      const current = this.ariaCurrentWhenActive();
      return {
        ...(current === false || current === undefined
          ? {}
          : { 'aria-current': current === true ? 'true' : current }),
        ...(this.muiRouterLinkActive() === 'selected' ? { selected: true } : {}),
      };
    });

    let previous = false;
    effect(() => {
      const active = this.isActive();
      if (active === previous) return;
      previous = active;
      untracked(() => this.isActiveChange.emit(active));
    });
  }
}
