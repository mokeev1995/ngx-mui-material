Checkboxes let users choose one or more items from a set. `mui-checkbox` renders the Material UI `Checkbox` as a form control (`[(checked)]`, `formControlName`, `ngModel` or `[formField]`). The page also covers `mui-form-control-label`, which adds a label to a checkbox, switch or radio, and `mui-form-group`, which lays out a set of them.

MUI documentation: <https://mui.com/material-ui/react-checkbox/>.

## Basic

`mui-checkbox` works alone: `checked` sets the initial state, `disabled` blocks it. Give it an `aria-label` when there is no visible label: the attribute moves to the native input.

{{ NgDocActions.demo('CheckboxBasicDemo') }}

## Label

`mui-form-control-label` puts a clickable label next to `mui-checkbox`. Put the control inside it: its `[(checked)]`, `formControlName` or `[formField]` keep working. The label's `disabled` and `required` reach the control.

{{ NgDocActions.demo('CheckboxLabelDemo') }}

## Size

`size` is `medium` (the default) or `small`. For other sizes set the icon size through `sx`.

{{ NgDocActions.demo('CheckboxSizeDemo') }}

## Color

`color` takes a color of the theme palette: `primary` (the default), `secondary`, `success`, `warning`, `error`, `info` or `default`.

{{ NgDocActions.demo('CheckboxColorDemo') }}

## Controlled

`[(checked)]` binds the state to a signal, so you can read and set it. Without a binding the control keeps its own state.

{{ NgDocActions.demo('CheckboxControlledDemo') }}

## Indeterminate

A parent checkbox shows `indeterminate` when only some of its children are chosen. The state is yours: compute it from the children.

{{ NgDocActions.demo('CheckboxIndeterminateDemo') }}

## Form group

`mui-form-group` lays out several controls; with `mui-form-control`, `mui-form-label` and `mui-form-helper-text` it makes a labelled set. `row` puts them in one line.

{{ NgDocActions.demo('CheckboxFormGroupDemo') }}

## Label placement

`labelPlacement` of `mui-form-control-label` is `end` (the default), `start`, `top` or `bottom`.

{{ NgDocActions.demo('CheckboxLabelPlacementDemo') }}

## Icon

`icon`, `checkedIcon` and `indeterminateIcon` replace the default icons; give each as `<ng-template reactSlot="icon">` with an icon element inside (a plain string would break MUI, which clones the icon).

{{ NgDocActions.demo('CheckboxIconDemo') }}

## Customization

Colors and sizes through `sx` and the MUI class names (`Mui-checked`, `MuiSvgIcon-root`).

{{ NgDocActions.demo('CheckboxCustomizationDemo') }}

## In forms

`mui-checkbox` is a form control: put `formControlName`, `ngModel` or `[formField]` on it, also inside `mui-form-control-label`. The value is a boolean.

{{ NgDocActions.demo('CheckboxFormsDemo') }}
