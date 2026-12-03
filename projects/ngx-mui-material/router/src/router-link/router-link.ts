import { Directive, computed, inject, input } from '@angular/core';
import { ActivatedRoute, Router, type Params, type UrlTree } from '@angular/router';
import { contributeReactProps } from 'ngx-react-interop';
import { AngularLink } from 'ngx-react-interop/router';

/**
 * Turns a MUI navigation component into a link that navigates through the Angular router: the
 * component renders an `<a href>`, a plain click goes through the router (guards and resolvers run),
 * and Ctrl/Cmd/Shift-clicks, the middle button and `target="_blank"` keep the browser's behavior.
 *
 * Apply it to `mui-button`, `mui-icon-button`, `mui-fab`, `mui-link`, `mui-list-item-button`,
 * `mui-menu-item`, `mui-tab`, `mui-bottom-navigation-action`, `mui-card-action-area`,
 * `mui-pagination-item` or any other wrapper of a MUI `ButtonBase`-based component.
 *
 * @example
 * ```html
 * <mui-button muiRouterLink="/home">Home</mui-button>
 * <mui-button [muiRouterLink]="['/items', id]" [queryParams]="{ tab: 'a' }" fragment="top">Item</mui-button>
 * ```
 *
 * @see https://angular.dev/api/router/RouterLink
 */
@Directive({ selector: '[muiRouterLink]' })
export class MuiRouterLink {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  /**
   * The target: a URL, or router commands like `['/items', id]`. `null` or `undefined` leaves the
   * component as it is, without a link.
   */
  readonly muiRouterLink = input<string | readonly unknown[] | null | undefined>();
  /** Query parameters of the URL. */
  readonly queryParams = input<Params | null | undefined>();
  /** The fragment of the URL (without `#`). */
  readonly fragment = input<string | null | undefined>();
  /** Replaces the current history entry instead of adding one. */
  readonly replaceUrl = input(false);
  /** History state stored with the entry. */
  readonly state = input<Record<string, unknown> | undefined>();
  /** The route that relative commands are resolved against (the current route by default). */
  readonly relativeTo = input<ActivatedRoute | null | undefined>();

  /** The target as a URL tree, `null` without a target. */
  readonly urlTree = computed<UrlTree | null>(() => {
    const target = this.muiRouterLink();
    if (target === null || target === undefined) return null;
    return this.router.createUrlTree(typeof target === 'string' ? [target] : [...target], {
      relativeTo: this.relativeTo() ?? this.route,
      queryParams: this.queryParams(),
      fragment: this.fragment() ?? undefined,
    });
  });

  constructor() {
    contributeReactProps<Record<string, unknown>>(() => {
      const tree = this.urlTree();
      if (!tree) return {};
      return {
        component: AngularLink,
        to: this.router.serializeUrl(tree),
        replace: this.replaceUrl(),
        state: this.state(),
      };
    });
  }
}
