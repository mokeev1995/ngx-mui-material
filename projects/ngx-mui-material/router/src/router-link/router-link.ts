import { Directive, computed, inject, input } from '@angular/core';
import {
  ActivatedRoute,
  Router,
  type Params,
  type QueryParamsHandling,
  type UrlTree,
} from '@angular/router';
import { contributeReactProps } from 'ngx-react-interop';
import { AngularLink } from 'ngx-react-interop/router';
import { injectNavigationCount } from '../internal/navigation-count';

/**
 * Turns a MUI navigation component into a link that navigates through the Angular router: the
 * component renders an `<a href>`, a plain click goes through the router (guards and resolvers run),
 * and Ctrl/Cmd/Shift-clicks, the middle button and `target="_blank"` keep the browser's behavior.
 * The inputs follow Angular's `RouterLink`.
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
  private readonly navigated = injectNavigationCount();

  /**
   * The target: a URL, or router commands like `['/items', id]`. `null` or `undefined` leaves the
   * component as it is, without a link.
   */
  readonly muiRouterLink = input<string | readonly unknown[] | null | undefined>();
  /** Query parameters of the URL. */
  readonly queryParams = input<Params | null | undefined>();
  /** The fragment of the URL (without `#`). */
  readonly fragment = input<string | null | undefined>();
  /** How the query parameters combine with the current ones: `merge` or `preserve`. */
  readonly queryParamsHandling = input<QueryParamsHandling | null | undefined>();
  /** Keeps the fragment of the current URL. */
  readonly preserveFragment = input(false);
  /** Navigates without changing the browser URL. */
  readonly skipLocationChange = input(false);
  /** Replaces the current history entry instead of adding one. */
  readonly replaceUrl = input(false);
  /** History state stored with the entry. */
  readonly state = input<Record<string, unknown> | undefined>();
  /** Transient information about this navigation (`Navigation.extras.info`). */
  readonly info = input<unknown>();
  /** Where to open the link (the `target` attribute); a click on another one is left to the browser. */
  readonly target = input<string | undefined>();
  /** The route that relative commands are resolved against (the current route by default). */
  readonly relativeTo = input<ActivatedRoute | null | undefined>();

  /** The target as a URL tree, `null` without a target. Follows the router's current URL. */
  readonly urlTree = computed<UrlTree | null>(() => {
    this.navigated();
    const target = this.muiRouterLink();
    if (target === null || target === undefined) return null;
    return this.router.createUrlTree(typeof target === 'string' ? [target] : [...target], {
      relativeTo: this.relativeTo() ?? this.route,
      queryParams: this.queryParams(),
      fragment: this.fragment() ?? undefined,
      queryParamsHandling: this.queryParamsHandling(),
      preserveFragment: this.preserveFragment(),
    });
  });

  constructor() {
    contributeReactProps<Record<string, unknown>>(() => {
      const tree = this.urlTree();
      if (!tree) return {};
      const target = this.target();
      // AngularLink knows only `replace` and `state`: the other options need our own click handler.
      const custom = this.skipLocationChange() || this.info() !== undefined;
      return {
        component: AngularLink,
        to: this.router.serializeUrl(tree),
        replace: this.replaceUrl(),
        state: this.state(),
        target,
        ...(custom
          ? {
              onClick: (event: MouseEvent) => {
                if (
                  event.defaultPrevented ||
                  event.button !== 0 ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  (target && target !== '_self')
                ) {
                  return;
                }
                event.preventDefault();
                void this.router.navigateByUrl(tree, {
                  skipLocationChange: this.skipLocationChange(),
                  replaceUrl: this.replaceUrl(),
                  state: this.state(),
                  info: this.info(),
                });
              },
            }
          : {}),
      };
    });
  }
}
