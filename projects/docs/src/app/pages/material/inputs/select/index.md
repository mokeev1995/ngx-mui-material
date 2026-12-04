A select lets users choose one or more items from a list. `mui-select` renders the Material UI `Select` as a form control (`[(value)]`, `formControlName`, `ngModel` or `[formField]`); its options are nested `mui-menu-item`s. `mui-native-select` is the browser's own `<select>`, and `mui-text-field` becomes a select with `select`.

MUI documentation: <https://mui.com/material-ui/react-select/>.

## Basic

Put one `mui-menu-item` per option inside `mui-select`; its `value` is what the select gets. Wrap the select in `mui-form-control` with a `mui-input-label` and point `labelId` at the label, so the label floats and the field is named for assistive technology. `@for` works between the items.

{{ NgDocActions.demo('SelectBasicDemo') }}

## Variants

`variant` is `outlined` (the default), `filled` or `standard`. Set it on the select and on the form control, so the label and the field agree.

{{ NgDocActions.demo('SelectVariantsDemo') }}

## Labels and helper text

`mui-form-helper-text` under the select adds a hint. Without a label, use `displayEmpty` and an item with an empty `value` as the placeholder, and give the select an `aria-label`.

{{ NgDocActions.demo('SelectLabelsAndHelperTextDemo') }}

## Auto width

By default the menu is as wide as the field. `autoWidth` sizes the menu by its widest item instead.

{{ NgDocActions.demo('SelectAutoWidthDemo') }}

## Other props

`disabled`, `error` and `required` of the surrounding `mui-form-control` reach the select; `readOnly` goes on the select itself. Bound to a form, the select follows the form's state the same way.

{{ NgDocActions.demo('SelectOtherPropsDemo') }}

## Controlled open state

`open` sets the state of the menu from outside; `(opened)` and `(closed)` report the changes, so you keep the state in a signal.

{{ NgDocActions.demo('SelectControlledOpenDemo') }}

## Multiple

With `multiple` the value is an array and the menu stays open while the user picks. Bind a `signal<string[]>`.

{{ NgDocActions.demo('SelectMultipleDemo') }}

## Native select

`mui-native-select` renders a native `<select>`, which opens the platform's own picker (best on touch devices). A native `<select>` takes only real `<option>` elements, so the options are data: `options` is an array of `{ value, label, disabled? }`.

{{ NgDocActions.demo('SelectNativeSelectDemo') }}

## Text field select

`mui-text-field` with `select` shows its options through `mui-menu-item` children, and keeps `label`, `helperText` and the form error display of the text field. Its value is a single value; use `mui-select` for `multiple`.

{{ NgDocActions.demo('SelectTextFieldSelectDemo') }}

## Customization

Style the outline and the icon through `sx` and the MUI class names.

{{ NgDocActions.demo('SelectCustomizationDemo') }}

## In forms

`mui-select`, `mui-native-select` and `mui-text-field` are form controls: put `formControlName`, `ngModel` or `[formField]` on them. They are touched when focus leaves, and show the form's error.

{{ NgDocActions.demo('SelectFormsDemo') }}

## Angular specifics

- **The items are collected.** MUI's `Select` clones its children to mark the chosen one and to attach click handlers, so `mui-select` renders the nested `mui-menu-item`s itself (ADR 0004). A `mui-menu-item` therefore has no element of its own in the page: a `(click)` on it does not fire; listen to `(valueChange)` on the select.
- **The text of an item is read once.** The select shows the text of the chosen item. The text is read when the item is created, so an item whose text changes later keeps showing the old text in the field (the menu itself is live). Use `renderValue` for a computed display.
- **Not yet covered:** grouping with `ListSubheader` and the Customization examples (they arrive with the List and Menu components).

## Accessibility

The field has the `combobox` role and the menu is a `listbox`. Name the select with `labelId` (a visible label) or `aria-label`. Arrow keys, Home, End and type-ahead work as in MUI.
