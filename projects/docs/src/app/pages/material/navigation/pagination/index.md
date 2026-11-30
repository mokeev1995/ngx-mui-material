Pagination moves between pages of a long list. `mui-pagination` is MUI's `Pagination`, a row of page buttons.

MUI documentation: <https://mui.com/material-ui/react-pagination/>.

## Basic

`count` is the number of pages.

{{ NgDocActions.demo('PaginationBasicDemo') }}

## Controlled page

`[(page)]` reads and writes the current page; there is no `defaultPage`, start the model with the first page.

{{ NgDocActions.demo('PaginationControlledDemo') }}

## Variants and shape

`variant` is `text` or `outlined`, `shape` is `circular` or `rounded`, `color` a theme color.

{{ NgDocActions.demo('PaginationVariantsDemo') }}

## Sizes

{{ NgDocActions.demo('PaginationSizesDemo') }}

## Page range

`siblingCount` and `boundaryCount` set how many page numbers stay visible around the current page and at both ends; `showFirstButton` and `showLastButton` add jump buttons.

{{ NgDocActions.demo('PaginationRangeDemo') }}

## Playground

{{ NgDocActions.playground('PaginationPlayground') }}

## Angular specifics

- `page` is a `model`: `[(page)]` or `[page]` with `(pageChange)`.
- `renderItem` is a React render prop (it receives the item's props); `mui-pagination-item` is the item as a standalone component.

## Accessibility

The buttons get an `aria-label` from `getItemAriaLabel` (default English texts); give a translating function for other languages.

## API

`MuiPagination`, `MuiPaginationItem`. React API: <https://mui.com/material-ui/api/pagination/>.
