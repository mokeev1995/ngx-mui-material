`mui-stack` lays its children out in one direction with equal spacing.

MUI documentation: <https://mui.com/material-ui/react-stack/>.

## Basic

{{ NgDocActions.demo('StackBasicDemo') }}

## Direction

{{ NgDocActions.demo('StackDirectionDemo') }}

## Dividers

{{ NgDocActions.demo('StackDividersDemo') }}

## Responsive values

{{ NgDocActions.demo('StackResponsiveDemo') }}

## Playground

{{ NgDocActions.playground('StackPlayground') }}

## Angular specifics

- `direction` is `column` by default; it can differ per breakpoint.
- `spacing` is a multiple of the theme spacing.
- `useFlexGap` is `true` by default (MUI's default is `false`): projected items are not direct children of the stack, so MUI's margin-based spacing could not reach them, while the flex `gap` can. The MUI `divider` prop is not supported, because MUI inserts it between React children; put a `mui-divider` between the items as the demo shows.

## Accessibility

Reversed directions change only the look, not the reading order.

## API

`MuiStack`. React API: <https://mui.com/material-ui/api/stack/>.
