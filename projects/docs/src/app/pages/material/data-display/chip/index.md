A chip is a compact element that stands for a tag, a filter, a contact or an action.

MUI documentation: <https://mui.com/material-ui/react-chip/>.

## Basic chip

`filled` (the default) and `outlined`. The text is the `label` input.

{{ NgDocActions.demo('ChipBasicDemo') }}

## Chip actions

A chip is clickable (`[clickable]="true"`, with `(click)` for the handler) and deletable (`[deletable]="true"`, emits `(delete)`).

{{ NgDocActions.demo('ChipActionsDemo') }}

## Custom delete icon

`deleteIcon` takes a template.

{{ NgDocActions.demo('ChipCustomDeleteIconDemo') }}

## Clickable link

`component="a"` with `href` makes the chip a link.

{{ NgDocActions.demo('ChipLinkDemo') }}

## Chip adornments

`avatar` and `icon` take templates and are shown before the label.

{{ NgDocActions.demo('ChipAdornmentsDemo') }}

## Sizes and colors

`size` is `small` or `medium`; `color` is a theme color.

{{ NgDocActions.demo('ChipSizesColorsDemo') }}

## Chips array

Render a list of chips with `@for` and remove one in `(delete)`.

{{ NgDocActions.demo('ChipArrayDemo') }}

## Multiline chip

By default the label is one line. For a long label let it wrap: `height: 'auto'` on the chip and `whiteSpace: 'normal'` on `.MuiChip-label` through `sx`.

{{ NgDocActions.demo('ChipMultilineDemo') }}

## Customization

Colors, borders and weights go through `sx`; for the parts use the MUI class names (`.MuiChip-label`, `.MuiChip-deleteIcon`).

{{ NgDocActions.demo('ChipCustomizationDemo') }}

## Playground

{{ NgDocActions.playground('ChipPlayground') }}

## Angular specifics

MUI shows the delete icon whenever it has an `onDelete` callback. A wrapper output is always connected, so the icon is shown only with `[deletable]="true"`. The `avatar` and `icon` templates are placed as they are: MUI's own spacing class is not applied to them, so style them yourself (the avatar demo shows how). `label` is a string or `<ng-template reactSlot="label">`.

## Accessibility

A clickable chip is a button; a deletable one can be removed with Backspace or Delete. Give an icon-only chip an `aria-label`.

## API

`MuiChip`. React API: <https://mui.com/material-ui/api/chip/>.
