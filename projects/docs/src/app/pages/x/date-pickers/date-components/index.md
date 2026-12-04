`mui-date-picker` is a text field with a calendar. Its siblings split the same thing by device or by part: `mui-desktop-date-picker` and `mui-mobile-date-picker`, the always-visible `mui-static-date-picker`, and the bare calendars `mui-date-calendar`, `mui-month-calendar` and `mui-year-calendar`. `mui-picker-day` is the day button, for custom day slots. All of them are imported from `ngx-mui-material/x-date-pickers`.

MUI documentation: <https://mui.com/x/react-date-pickers/date-picker/>.

## Basic

`[(value)]` holds the date. The field accepts typing, the button opens the calendar.

{{ NgDocActions.demo('DateComponentsBasicDemo') }}

## Desktop and mobile

`mui-date-picker` picks the variant by the pointer of the device (`desktopModeMediaQuery`). Use the two components directly to force one: a popover for desktop, a dialog for mobile.

{{ NgDocActions.demo('DateComponentsResponsiveDemo') }}

## Static picker

The static picker has no field and no popover: it is the calendar with its toolbar, placed in the page.

{{ NgDocActions.demo('DateComponentsStaticDemo') }}

## Calendars

The calendars are the building blocks of the pickers and work alone. They share a value here.

{{ NgDocActions.demo('DateComponentsCalendarsDemo') }}

## Views

`views` chooses which parts of the date the user picks and `openTo` the one that opens first. Combine it with `format` to match.

{{ NgDocActions.demo('DateComponentsViewsDemo') }}

## Validation

`minDate`, `maxDate`, `disablePast`, `disableFuture` and `shouldDisableDate` limit the choice. The `(errored)` output reports the reason (`minDate`, `maxDate`, `shouldDisableDate`, `invalidDate` …) or `null`.

{{ NgDocActions.demo('DateComponentsValidationDemo') }}

## Forms

The pickers work with Reactive Forms, `ngModel` and Signal Forms without extra attributes. A required control shows its error once touched; the picker is touched when the field loses focus or the popover closes.

{{ NgDocActions.demo('DateComponentsFormsDemo') }}

## Timezones

`timezone` sets the zone the value is shown in; the value itself keeps its instant. With Day.js, load the `utc` and `timezone` plugins first.

{{ NgDocActions.demo('DateComponentsTimezoneDemo') }}

## Shortcuts

Pass `PickersShortcuts` as the `shortcuts` slot and list the items in `slotProps.shortcuts`.

{{ NgDocActions.demo('DateComponentsShortcutsDemo') }}

## Opening button

`slotProps.openPickerButton` and `slotProps.textField` tune the button and the field.

{{ NgDocActions.demo('DateComponentsOpenButtonDemo') }}

## Lifecycle

A picker opens, the user changes the value, and the change is either committed or dropped. `(opened)` and `(closed)` follow the popover, `(accept)` fires when a value is committed (on mobile after OK, on desktop on selection), and the value itself changes through `[(value)]` at every step. Use `closeOnSelect` to keep the popover open after a day is picked.

## Accessibility

The field is a group of editable sections: each section is announced with its name and value, arrow keys change it, and typing digits moves on to the next section. The calendar is a grid with `aria-selected` on the chosen day; arrow keys move between days, `PageUp` and `PageDown` change the month. The opening button has a localized `aria-label` (`localeText.openDatePickerDialogue`). Give the field a `label` so it has an accessible name.

## Calendar systems

The calendar system comes from the date adapter. `withDatePickers` takes any MUI X adapter (Day.js, date-fns, Luxon, Moment); for other systems, such as Hijri or Jalali, use the adapter that MUI X publishes for them and pass it as `dateAdapter`. The pickers do not change otherwise.

## Custom layout and field

`slots.layout` replaces the layout of the popover (the calendar, the toolbar, the actions) and `slots.field` the text field. Both take React components, so they are written once as ordinary React and passed to the input. The simpler tools are `slotProps.textField`, `slotProps.openPickerButton` and `slotProps.actionBar`, which cover most cases without a custom component.

## Range pickers

Date range, time range and date time range pickers are part of MUI X Pro. They are not in ngx-mui-material yet; see the Date Pickers entry in the Pro plans.

## Outputs

`(accept)` fires when the user commits a value, `(opened)` and `(closed)` follow the popover, `(monthChange)` and `(yearChange)` follow the calendar, and `[(view)]` is the current view. The static picker and the calendars have no popover: their touched state follows `focusout`.
