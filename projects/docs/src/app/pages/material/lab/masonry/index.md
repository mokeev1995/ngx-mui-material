Masonry packs items of different heights into columns without gaps. It lives in the lab package of MUI, so it needs `@mui/lab` and is imported from `ngx-mui-material/lab`. `mui-masonry` is MUI's `Masonry`; each item is a `mui-masonry-item`.

MUI documentation: <https://mui.com/material-ui/react-masonry/>.

## Basic

`columns` is the number of columns and `spacing` the gap, a factor of the theme spacing.

{{ NgDocActions.demo('MasonryBasicDemo') }}

## Image masonry

Images of different heights; give them a height so the layout is known before they load.

{{ NgDocActions.demo('MasonryImageDemo') }}

## Columns

`columns` takes a number or an object keyed by breakpoint.

{{ NgDocActions.demo('MasonryColumnsDemo') }}

## Spacing

`spacing` takes a number or an object keyed by breakpoint.

{{ NgDocActions.demo('MasonrySpacingDemo') }}

## Sequential

By default an item goes under the shortest column. With `[sequential]="true"` the items fill the columns one after another, in the order of the markup.

{{ NgDocActions.demo('MasonrySequentialDemo') }}

## Server-side rendering

The layout is measured in the browser. `defaultColumns`, `defaultHeight` and `defaultSpacing` give the server the values to render before that.

{{ NgDocActions.demo('MasonrySsrDemo') }}

## Playground

{{ NgDocActions.playground('MasonryPlayground') }}

## Angular specifics

MUI's layout reads the items as direct children of its root element and sets their order, so the masonry renders its `mui-masonry-item` children itself (the same mechanism as `mui-tabs` and `mui-tab`). Put every item in a `mui-masonry-item`, including inside `@for` and `@if`; anything else placed directly in the masonry is dropped. An item is a MUI `Box`, so it takes `sx`, `className` and `component`.

The layout is measured in the browser: on the server and in jsdom the items stay in one column. Give the items a height (an image with `height` set, or a fixed `sx` height) before they load, or the masonry waits for them.

## Accessibility

Masonry changes only the visual order (`order` in CSS); the reading order stays that of the markup. Keep the items independent of each other.
