An accordion shows a heading and, on a click, expands a panel with more content. `mui-accordion` renders MUI's `Accordion`.

MUI documentation: <https://mui.com/material-ui/react-accordion/>.

## Basic accordion

`mui-accordion` holds a `mui-accordion-summary` (always first) and a `mui-accordion-details`. `[expanded]` opens a panel, `[disabled]` blocks it.

{{ NgDocActions.demo('AccordionBasicDemo') }}

## Expand icon

Put the icon in `<ng-template #expandIcon>` inside the summary; MUI rotates it when the panel opens.

{{ NgDocActions.demo('AccordionExpandIconDemo') }}

## Controlled

`[(expanded)]` is a model. Here one signal holds the open panel, so opening one closes the others.

{{ NgDocActions.demo('AccordionControlledDemo') }}

## Actions

`mui-accordion-actions` adds a row of buttons below the details.

{{ NgDocActions.demo('AccordionActionsDemo') }}

## Variants

`variant="outlined"`, `square` and `disableGutters` change the look of the panel.

{{ NgDocActions.demo('AccordionVariantsDemo') }}

## Customization

Style the panel through `sx` and the MUI class names (`.MuiAccordionSummary-root`, `.Mui-expanded`).

{{ NgDocActions.demo('AccordionCustomizationDemo') }}

## Transition

`slots.transition` replaces the default collapse; `slotProps.transition` sets its timing.

{{ NgDocActions.demo('AccordionTransitionDemo') }}

## Playground

{{ NgDocActions.playground('AccordionPlayground') }}

## Angular specifics

- MUI takes the first child of `Accordion` as the summary and puts the rest into the collapsing region, so the accordion renders its `mui-accordion-summary`, `-details` and `-actions` itself (ADR 0004). Nothing else may sit directly in `mui-accordion`.
- `expandIcon` is an `<ng-template #expandIcon>` in the summary (or a string).
- `[(expanded)]` is a model; set it back to refuse a change.

## Accessibility

The summary is a button with `aria-expanded`; the panel is a region labelled by it. Give the summary an `id` and `aria-controls` when the page links to it.

## API

`MuiAccordion`, `MuiAccordionSummary`, `MuiAccordionDetails`, `MuiAccordionActions`. React API: <https://mui.com/material-ui/api/accordion/>.
