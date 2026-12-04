MUI has no Transfer List component: its page shows how to build one from a `List`, `Checkbox` and `Button`. It is the same here. The demo keeps two arrays and the checked items in signals; the buttons move the checked items from one list to the other.

MUI documentation: <https://mui.com/material-ui/react-transfer-list/>.

## Basic

Each row is a `mui-list-item-button` with a `mui-checkbox` inside; a click on the row and on the checkbox toggles the same item. The move buttons are disabled while nothing is checked on their side, and the checkboxes have an accessible name.

{{ NgDocActions.demo('TransferListBasicDemo') }}

## As a form control

To use the same thing as a field of a form (Reactive Forms, `ngModel` or Signal Forms), make it a custom control. A component with the `MuiFormControlBinding` host directive, a `provideMuiValueHost` provider and a `value` model works like the library's own controls; see the "custom control" scenario on the [Forms](/integration/forms) page.
