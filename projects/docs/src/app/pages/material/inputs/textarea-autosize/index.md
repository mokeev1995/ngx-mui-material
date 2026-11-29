`mui-textarea-autosize` is a textarea that grows with its text. It has no label, border or helper text: it is the bare building block that `multiline` text fields use. Reach for it when you style the box yourself. It is a form control, so it works with `[(value)]`, Reactive Forms, template-driven forms and Signal Forms.

MUI documentation: <https://mui.com/material-ui/react-textarea-autosize/>.

## Basic textarea

The height follows the text. `minRows` is the height of an empty textarea.

{{ NgDocActions.demo('TextareaAutosizeBasicDemo') }}

## Minimum and maximum rows

`minRows` and `maxRows` bound the growth: past `maxRows` the textarea scrolls.

{{ NgDocActions.demo('TextareaAutosizeMinMaxRowsDemo') }}

## Playground

{{ NgDocActions.playground('TextareaAutosizePlayground') }}

## Angular specifics

- **Forms.** The control follows `disabled`, `required` and `readonly` of the form, sets `aria-invalid` when the form shows an error, and is touched on blur. It shows no helper text: print messages yourself.

{{ NgDocActions.demo('TextareaAutosizeFormsDemo') }}

- MUI keeps a hidden second textarea to measure the height. It is `aria-hidden`, so queries for the visible textarea should skip it.

## Accessibility

A bare textarea has no label. Add `aria-label`, or an `id` that a `<label for>` points to; both on the host move to the textarea.

## API

`MuiTextareaAutosize`. React API: <https://mui.com/material-ui/api/textarea-autosize/>.
