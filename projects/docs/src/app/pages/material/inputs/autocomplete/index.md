Autocomplete is a text input with a list of suggestions. `mui-autocomplete` renders the Material UI `Autocomplete` as a form control (`[(value)]`, `formControlName`, `ngModel` or `[formField]`). Its input is a text field by default; the page also shows `createFilterOptions`, MUI's own filter factory, which `ngx-mui-material/material` re-exports.

MUI documentation: <https://mui.com/material-ui/react-autocomplete/>.

## Basic

`options` is an array and `label` names the input. The value is the chosen option, or `null` while nothing is chosen. A `placeholder`, `helperText` and `variant` go to the text field.

{{ NgDocActions.demo('AutocompleteBasicDemo') }}

## Options

Options may be objects. The text is taken from `label` unless you set `getOptionLabel`. Objects are compared by identity: pass `isOptionEqualToValue` when the value is a copy of an option, as when a form restores it.

{{ NgDocActions.demo('AutocompleteOptionsDemo') }}

## Controllable states

The value (`[(value)]`) and the text of the input (`inputValue`, updated from `(inputChange)`) are separate states. `(inputChange)` emits `{ value, reason }`, where `reason` says whether the user typed, picked an option or cleared the input.

{{ NgDocActions.demo('AutocompleteControllableStatesDemo') }}

## Free solo

`freeSolo` lets users enter text that is not an option; the value is then that string. Pair it with `disableClearable` for a search box.

{{ NgDocActions.demo('AutocompleteFreeSoloDemo') }}

## Grouped

`groupBy` returns the group of an option. Keep the options sorted by group, or the headings repeat.

{{ NgDocActions.demo('AutocompleteGroupedDemo') }}

## Disabled options

`getOptionDisabled` marks options that cannot be chosen.

{{ NgDocActions.demo('AutocompleteDisabledOptionsDemo') }}

## Multiple values

With `multiple` the value is an array and the chosen items appear as chips. Bind a `signal<string[]>`; `limitTags` folds the chips, `disableCloseOnSelect` keeps the list open.

{{ NgDocActions.demo('AutocompleteMultipleDemo') }}

## Sizes and variants

`size` is `medium` or `small`. `variant` (`outlined`, `filled`, `standard`) goes to the text field.

{{ NgDocActions.demo('AutocompleteSizesDemo') }}

## Custom options

An `<ng-template #option let-option>` inside `mui-autocomplete` renders each option: the template gets the option as its implicit value, and MUI's props (key, handlers, `aria-selected`) land on the `<li>` the wrapper creates around it.

{{ NgDocActions.demo('AutocompleteCustomOptionDemo') }}

## Asynchronous requests

Load options as the user types: keep the text from `(inputChange)` in a signal, make a `resource()` of it, and give `loading` the resource's `isLoading()`. When the server does the filtering, pass `filterOptions` that returns the options unchanged.

{{ NgDocActions.demo('AutocompleteAsynchronousRequestsDemo') }}

## Fixed options

Some chosen values cannot be removed: put them back in `(valueChange)`.

{{ NgDocActions.demo('AutocompleteFixedOptionsDemo') }}

## Custom filter

`filterOptions` replaces the default filter: here an option must start with the typed text.

{{ NgDocActions.demo('AutocompleteCustomFilterDemo') }}

## Search as you type

`(inputChange)` gives the typed text; the `option` template bolds the matching part of each option.

{{ NgDocActions.demo('AutocompleteHighlightsDemo') }}

## Checkboxes

A `mui-checkbox` in the `option` template shows what is chosen; `disableCloseOnSelect` keeps the list open.

{{ NgDocActions.demo('AutocompleteCheckboxesDemo') }}

## In forms

`mui-autocomplete` is a form control: put `formControlName`, `ngModel` or `[formField]` on it. It is touched on blur and shows the form's error and its message.

{{ NgDocActions.demo('AutocompleteFormsDemo') }}

## Angular specifics

- **A custom input.** `renderInput` takes a function as in MUI and replaces the default text field.
- **`inputValue` is not a model.** Switching an input between uncontrolled and controlled makes React warn, so `inputValue` is a plain input and `(inputChange)` is an output; keep the text in a signal when you need it.
- **Not yet covered:** Fixed options, Checkboxes, Search as you type with highlighting, Virtualization, Country select, Custom filter and Hint demos of MUI. The pieces they need (`renderTags`, `renderGroup`, `filterOptions`) work as inputs.

## Accessibility

The input has the `combobox` role and the popup is a `listbox`. Give the autocomplete a visible `label` or an `aria-label`; arrow keys, Enter and Escape work as in MUI.
