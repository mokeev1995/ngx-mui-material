A radio group lets users choose exactly one option from a set. `mui-radio-group` is the form control: it holds the value (`[(value)]`, `formControlName`, `ngModel` or `[formField]`), and `mui-radio` is one option. The page also uses `mui-form-control-label` (the labels) and `mui-form-label` (the title of the group).

MUI documentation: <https://mui.com/material-ui/react-radio-button/>.

## Radio group

`mui-radio-group` holds the chosen value: `[(value)]`, `formControlName`, `ngModel` or `[formField]`. Each `mui-radio` has a `value`; wrap it in `mui-form-control-label` for a label. A `mui-form-label` names the group.

{{ NgDocActions.demo('RadioGroupBasicDemo') }}

## Direction

`row` lays the radios out in a line.

{{ NgDocActions.demo('RadioGroupDirectionDemo') }}

## Controlled

`[(value)]` binds the chosen value to a signal. A radio can also be used alone, with `[(checked)]`, outside a group.

{{ NgDocActions.demo('RadioGroupControlledDemo') }}

## Size

`size` is `medium` (the default) or `small`. Set it on each `mui-radio`.

{{ NgDocActions.demo('RadioGroupSizeDemo') }}

## Color

`color` takes a color of the theme palette.

{{ NgDocActions.demo('RadioGroupColorDemo') }}

## Label placement

`labelPlacement` of `mui-form-control-label` moves the label around the radio.

{{ NgDocActions.demo('RadioGroupLabelPlacementDemo') }}

## Show error

A radio has no error color of its own: show the error on the label and the helper text of a `mui-form-control` with `error`. Bound to a form, the group reports its errors the same way.

{{ NgDocActions.demo('RadioGroupErrorDemo') }}

## In forms

The group is the form control, the radios are not: put `formControlName`, `ngModel` or `[formField]` on `mui-radio-group`. `disable()` of the form disables every radio.

{{ NgDocActions.demo('RadioGroupFormsDemo') }}
