A picker is made of parts: the text field, the popover or dialog, the calendar, the toolbar and the action bar. Every wrapper exposes MUI's `slots` and `slotProps` to replace or configure them, and `sx` / `className` style the root.

MUI documentation: <https://mui.com/x/react-date-pickers/custom-components/>.

## Slot props

`slotProps` is the usual way: it passes props to a part without replacing it. The demo shrinks the text field, trims the actions of the popover and rounds the corners with `sx`. The wrapper merges its form state (error, helper text, required) into `slotProps.textField`; your own props there win.

{{ NgDocActions.demo('DatePickersCustomizationSlotsDemo') }}

## Slots

`slots` replaces a whole part with a React component, for example the day (`mui-picker-day` is the day button to start from) or the field. A slot is a React component, so write it as one; see [Passing any prop](/integration/passing-any-prop) for passing React values from Angular.

## Theme

The pickers read the theme of `withMuiTheme()`: colors, typography, shape and the component overrides of `MuiPickersDay`, `MuiPickersCalendarHeader` and the others work as in MUI.
