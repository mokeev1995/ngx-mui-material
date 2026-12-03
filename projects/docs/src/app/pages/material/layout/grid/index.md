`mui-grid` is the current MUI `Grid` (the former Grid v2): a 12-column layout driven by CSS variables. A grid with `container` holds items, which are `mui-grid` too.

MUI documentation: <https://mui.com/material-ui/react-grid/>.

## Basic grid

{{ NgDocActions.demo('GridBasicDemo') }}

## Responsive sizes

{{ NgDocActions.demo('GridBreakpointsDemo') }}

## Spacing

{{ NgDocActions.demo('GridSpacingDemo') }}

## Auto layout

{{ NgDocActions.demo('GridAutoDemo') }}

## Playground

{{ NgDocActions.playground('GridPlayground') }}

## Angular specifics

- `size` is a number of columns, `'grow'`, `'auto'` or an object per breakpoint.
- `spacing`, `rowSpacing` and `columnSpacing` accept numbers or breakpoint objects.
- `offset` and `columns` change the layout further.
- Booleans are bound as properties: `[container]="true"`. Objects go through bindings: `[size]="{ xs: 12, md: 6 }"`.

## Accessibility

Keep the DOM order the same as the reading order; the grid only changes how it looks.

## API

`MuiGrid`. React API: <https://mui.com/material-ui/api/grid/>.
