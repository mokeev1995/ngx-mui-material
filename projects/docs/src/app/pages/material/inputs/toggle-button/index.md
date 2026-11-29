Toggle buttons switch an option on and off; a group of them picks one value or several. `mui-toggle-button-group` is a form control: bind `[(value)]`, `formControlName`, `ngModel` or `[formField]`.

MUI documentation: <https://mui.com/material-ui/react-toggle-button/>.

## Exclusive selection

With `[exclusive]="true"` one button at most is selected: the value is that button's `value`, or `null` when the selected button is clicked again.

{{ NgDocActions.demo('ToggleButtonBasicDemo') }}

## Multiple selection

Without `exclusive` the value is the array of selected values.

{{ NgDocActions.demo('ToggleButtonMultipleDemo') }}

## Size

{{ NgDocActions.demo('ToggleButtonSizeDemo') }}

## Color

{{ NgDocActions.demo('ToggleButtonColorDemo') }}

## Vertical buttons

{{ NgDocActions.demo('ToggleButtonVerticalDemo') }}

## Enforce value set

To keep one option always selected, refuse the `null` change: the group's `value` is a `model()` that has already taken the new value, so set it back (`group.value.set(view())`) instead of ignoring it.

{{ NgDocActions.demo('ToggleButtonEnforceValueSetDemo') }}

## Standalone toggle button

On its own, a `mui-toggle-button` shows `[selected]` and reports clicks with `(changed)`, which emits its `value`.

{{ NgDocActions.demo('ToggleButtonStandaloneDemo') }}

## Customization

{{ NgDocActions.demo('ToggleButtonCustomizationDemo') }}

## Playground

{{ NgDocActions.playground('ToggleButtonGroupPlayground') }}

## Angular specifics

- **Forms.** The group needs no extra attribute for forms: `formControlName="align"`, `[(ngModel)]` or `[formField]="form.align"` set the value, disable the group and mark it touched when focus leaves it. The Forms guide covers errors and validation.
- Inside a group, the group decides which buttons are selected; `(changed)` of a nested button does not fire, use the group's `(valueChange)`.
- MUI styles the first, middle and last buttons by counting the group's children; `mui-toggle-button-group` gives the nested buttons their position itself, so `@for` and `@if` work.

## Accessibility

The group has `role="group"` and each button `aria-pressed`. Name the group with `aria-label`, and every button that shows only an icon too.

## API

`MuiToggleButtonGroup`, `MuiToggleButton`. React API: <https://mui.com/material-ui/api/toggle-button-group/>.
