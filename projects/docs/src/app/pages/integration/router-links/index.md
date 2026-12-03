`muiRouterLink` turns a MUI button, link, tab or list item into an Angular Router link. The component renders a real `<a href>`, a plain click navigates through the router (guards and resolvers run), and Ctrl/Cmd/Shift-clicks and the middle button open the page the way the browser always does.

It lives in its own entry point, so the router stays an optional dependency:

```ts
import { MuiRouterLink, MuiRouterLinkActive } from 'ngx-mui-material/router';
```

## 1. Links on buttons

Put the directive on any wrapper of a MUI button-like component: `mui-button`, `mui-icon-button`, `mui-fab`, `mui-link`, `mui-list-item-button`, `mui-menu-item`, `mui-tab`, `mui-bottom-navigation-action`, `mui-card-action-area` and `mui-pagination-item`. It takes a URL or router commands, like Angular's `routerLink`, and the same options: `queryParams`, `queryParamsHandling`, `fragment`, `preserveFragment`, `relativeTo`, `replaceUrl`, `skipLocationChange`, `state`, `info` and `target`. Relative commands and `queryParamsHandling` follow the router: the `href` updates after each navigation.

{{ NgDocActions.demo('RouterLinksButtonsDemo') }}

```html
<mui-button muiRouterLink="/home">Home</mui-button>
<mui-button [muiRouterLink]="['/items', id]" [queryParams]="{ tab: 'a' }" fragment="top"
  >Item</mui-button
>
```

A `null` or `undefined` target leaves the component a plain button, so a link can switch off while data loads.

## 2. The active link

`muiRouterLinkActive` marks the link whose target matches the current URL: the component gets `aria-current="page"`. `ariaCurrentWhenActive` changes that value (`false` leaves it out), and `(isActiveChange)` reports every change. The value `selected` also sets its `selected` prop, which list items, menu items and tabs show as the highlighted state. By default a link is active on its own URL and every URL below it; `[muiRouterLinkActiveOptions]="{ exact: true }"` limits that to the same URL.

{{ NgDocActions.demo('RouterLinksActiveDemo') }}

Tabs and bottom navigation decide what is selected from their own `value`, so bind it to the current route as the Tabs and Bottom Navigation demos do.

## 3. Where it is used

- [Tabs](/material/navigation/tabs): navigation tabs.
- [Lists](/material/data-display/list): a side menu with the active item.
- [Bottom Navigation](/material/navigation/bottom-navigation): a mobile navigation bar.
- [Breadcrumbs](/material/navigation/breadcrumbs): links up the hierarchy.

## Angular specifics

- The directive adds the `component` and `to` props of the MUI component, so it overrides a `component` set on the element. Under the hood it uses `AngularLink` from `ngx-react-interop/router`, which is also usable as the `component` of any React component.
- A link rendered by a collecting parent (a `mui-tab` in `mui-tabs`, a `mui-link` in `mui-breadcrumbs`) works the same; only `(click)` is delivered to the element, as for every collected item.
- Without a target the directive does nothing, and the component keeps rendering its own element.
- It needs `provideRouter()` in the application; without it the directive cannot be created.
