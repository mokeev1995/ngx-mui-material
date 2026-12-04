A text field lets users enter and edit text. `mui-text-field` renders the Material UI `TextField`: a label, an input and a helper text in one component, in three variants. It is a form control, so it works with Signal Forms, Reactive Forms, template-driven forms or a plain `[(value)]` without extra attributes. The same page covers the building blocks it is made of: `mui-form-control`, `mui-input-label`, `mui-form-helper-text`, `mui-input-adornment`, `mui-input-base`, `mui-input`, `mui-filled-input` and `mui-outlined-input`.

MUI documentation: <https://mui.com/material-ui/react-text-field/>.

## Basic text field

`variant` is `outlined` (the default), `filled` or `standard`. Give the field a `label`.

{{ NgDocActions.demo('TextFieldBasicDemo') }}

## Form props

The usual attributes of an input are inputs of the wrapper: `required`, `disabled`, `type`, `placeholder`, `helperText`, `autoComplete`. `required` adds an asterisk to the label. `readonly` keeps the value readable and selectable but not editable (it follows a read-only field of a form).

{{ NgDocActions.demo('TextFieldFormPropsDemo') }}

## Validation

Set `error` and `helperText` yourself, or leave them out when the field is bound to a form: the first validation error then appears as the helper text once the field is touched (see the Forms guide). Explicit `error` and `helperText` always win over the automatic ones.

{{ NgDocActions.demo('TextFieldValidationDemo') }}

## Multiline

`multiline` turns the input into a textarea. `rows` fixes the height; `minRows` and `maxRows` let it grow with the text.

{{ NgDocActions.demo('TextFieldMultilineDemo') }}

## Select

`select` turns the field into a dropdown of `mui-menu-item`s, the same list `mui-select` takes. The `variant`, `label` and `helperText` of the field apply as usual. For a native `<select>` use `mui-native-select`.

{{ NgDocActions.demo('TextFieldSelectDemo') }}

## Input adornments

MUI keeps adornments in `slotProps.input`. The wrapper makes that easier: `startAdornment` and `endAdornment` take a string or a template, `<ng-template reactSlot="startAdornment">`, with a `mui-input-adornment` inside. A pending form control adds a progress indicator after the end adornment.

{{ NgDocActions.demo('TextFieldAdornmentsDemo') }}

## Sizes

`size` is `small` or `medium` (the default).

{{ NgDocActions.demo('TextFieldSizesDemo') }}

## Margin

`margin` adds vertical space around the field: `none`, `dense` or `normal`. In forms, prefer a flex or grid `gap`.

{{ NgDocActions.demo('TextFieldMarginDemo') }}

## Full width

`[fullWidth]="true"` stretches the field to its container.

{{ NgDocActions.demo('TextFieldFullWidthDemo') }}

## Uncontrolled vs. controlled

`[(value)]` is a two-way binding: the field shows the signal and writes every change back. A static `value` only sets the starting text and the field keeps its own state afterwards. With a form directive (`formControlName`, `[formControl]`, `ngModel`, `[formField]`) the form owns the value and you do not bind `value` at all.

{{ NgDocActions.demo('TextFieldControlledDemo') }}

## Components

`mui-text-field` is a shortcut for a `mui-form-control` holding a label, an input and a helper text. Compose them yourself for a different layout: the `mui-form-control` passes `error`, `disabled`, `required` and `size` to everything inside it, so the label and the helper text react together with the input.

{{ NgDocActions.demo('TextFieldComponentsDemo') }}

## Color

`color` takes a palette color of the theme. It shows while the field is focused; `[focused]="true"` forces it, as here.

{{ NgDocActions.demo('TextFieldColorDemo') }}

## Customization

Use `sx` for a single field and the theme (`components.MuiTextField`) for all of them.

{{ NgDocActions.demo('TextFieldCustomizationDemo') }}

## Limitations

The label of a field with a `type` such as `date`, a `placeholder` or an adornment can overlap the text: set `slotProps.inputLabel.shrink` to `true`. A number input still returns text: parse it, or wait for `mui-number-field`.

## Playground

{{ NgDocActions.playground('TextFieldPlayground') }}

## Angular specifics

- **Forms.** `mui-text-field`, `mui-input`, `mui-filled-input`, `mui-outlined-input` and `mui-input-base` are form controls. Bind `formControlName`, `[formControl]`, `[(ngModel)]` or `[formField]`: the value, `disabled`, `required`, validation errors and the pending state follow the form, and the field is marked as touched when it loses focus.

{{ NgDocActions.demo('TextFieldFormsDemo') }}

- `id`, `aria-*`, `title` and `tabindex` on the host element move to the native `<input>`, not to the field's root.
- Typing is synchronous: every character is in the form value before the next key press.
- Boolean props are bound as properties: `[required]="true"`.

## Accessibility

Always give the field a visible `label`, or an `aria-label` when the design has none. Use `helperText` for errors so that assistive technology reads them with the field, and do not rely on the red color alone.

## API

`MuiTextField`, `MuiFormControl`, `MuiFormHelperText`, `MuiInputLabel`, `MuiInputAdornment`, `MuiInputBase`, `MuiInput`, `MuiFilledInput`, `MuiOutlinedInput`. React API: <https://mui.com/material-ui/api/text-field/>.
