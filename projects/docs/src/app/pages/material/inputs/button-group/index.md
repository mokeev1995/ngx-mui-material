A button group joins related buttons into one block, for example the views of a page or the actions on a selection. Put `mui-button`s inside `mui-button-group`.

MUI documentation: <https://mui.com/material-ui/react-button-group/>.

## Basic button group

The group gives every nested button its `variant`, `size`, `color` and `disabled`, so set them once on the group.

{{ NgDocActions.demo('ButtonGroupBasicDemo') }}

## Button variants

`outlined` (the default), `text` and `contained`.

{{ NgDocActions.demo('ButtonGroupVariantsDemo') }}

## Sizes and colors

{{ NgDocActions.demo('ButtonGroupSizesColorsDemo') }}

## Vertical group

`orientation="vertical"` stacks the buttons.

{{ NgDocActions.demo('ButtonGroupVerticalDemo') }}

## Split button

A split button needs a menu (`mui-menu`, stage 15); this demo comes with it.

## Disabled elevation

`[disableElevation]="true"` removes the shadow of a `contained` group.

{{ NgDocActions.demo('ButtonGroupDisableElevationDemo') }}

## Loading

A button of the group can show `loading` like any button.

{{ NgDocActions.demo('ButtonGroupLoadingDemo') }}

## Split button

A button group with a menu: the main button acts, the arrow button opens `mui-menu` anchored to it.

{{ NgDocActions.demo('ButtonGroupSplitDemo') }}

## Playground

{{ NgDocActions.playground('ButtonGroupPlayground') }}

## Angular specifics

- MUI styles the first, middle and last buttons of a group by counting its children. Each `mui-button` is rendered separately, so `mui-button-group` tells every nested button its position itself: buttons added or removed with `@if` and `@for` keep the right corners.
- Each button keeps its own `(click)`.

## Accessibility

The group has `role="group"`. Give it a name with `aria-label` (or `aria-labelledby`) that says what the buttons are for.

## API

`MuiButtonGroup`. React API: <https://mui.com/material-ui/api/button-group/>.
