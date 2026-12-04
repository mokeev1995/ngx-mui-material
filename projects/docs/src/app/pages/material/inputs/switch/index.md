Switches toggle one setting on or off. `mui-switch` renders the Material UI `Switch` as a form control (`[(checked)]`, `formControlName`, `ngModel` or `[formField]`); use it with `mui-form-control-label` to add a label.

MUI documentation: <https://mui.com/material-ui/react-switch/>.

## Basic

`mui-switch` works alone: `checked` sets the initial state, `disabled` blocks it. Give it an `aria-label` when there is no visible label: the attribute moves to the native input.

{{ NgDocActions.demo('SwitchBasicDemo') }}

## Label

`mui-form-control-label` puts a clickable label next to `mui-switch`. Put the control inside it: its `[(checked)]`, `formControlName` or `[formField]` keep working. The label's `disabled` and `required` reach the control.

{{ NgDocActions.demo('SwitchLabelDemo') }}

## Size

`size` is `medium` (the default) or `small`.

{{ NgDocActions.demo('SwitchSizeDemo') }}

## Color

`color` takes a color of the theme palette: `primary` (the default), `secondary`, `success`, `warning`, `error`, `info` or `default`.

{{ NgDocActions.demo('SwitchColorDemo') }}

## Controlled

`[(checked)]` binds the state to a signal, so you can read and set it. Without a binding the control keeps its own state.

{{ NgDocActions.demo('SwitchControlledDemo') }}

## Form group

`mui-form-group` lays out several controls; with `mui-form-control`, `mui-form-label` and `mui-form-helper-text` it makes a labelled set. `row` puts them in one line.

{{ NgDocActions.demo('SwitchFormGroupDemo') }}

## Label placement

`labelPlacement` of `mui-form-control-label` is `end` (the default), `start`, `top` or `bottom`.

{{ NgDocActions.demo('SwitchLabelPlacementDemo') }}

## Customization

Colors through `sx` and the MUI class names (`Mui-checked`, `MuiSwitch-track`); `icon` and `checkedIcon` replace the thumb's content.

{{ NgDocActions.demo('SwitchCustomizationDemo') }}

## In forms

`mui-switch` is a form control: put `formControlName`, `ngModel` or `[formField]` on it, also inside `mui-form-control-label`. The value is a boolean.

{{ NgDocActions.demo('SwitchFormsDemo') }}
