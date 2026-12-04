A stepper shows progress through a sequence of steps. `mui-stepper` is MUI's `Stepper`; each step is a `mui-step` with a `mui-step-label`, a `mui-step-button` (clickable step) or a `mui-step-content` (vertical text). `mui-mobile-stepper` is the compact variant with dots, text or a progress bar; `mui-step-icon` and `mui-step-connector` are the parts you can restyle.

MUI documentation: <https://mui.com/material-ui/react-stepper/>.

## Basic

`[activeStep]` is the index of the current step: the ones before it are completed. You write the Back/Next buttons.

{{ NgDocActions.demo('StepperBasicDemo') }}

## Non-linear

With `[nonLinear]` and a `mui-step-button` in each step the user may open any step; you decide which steps are `[completed]`.

{{ NgDocActions.demo('StepperNonLinearDemo') }}

## Linear with optional steps

A `mui-step-label` takes `optional` (a string) for a step that may be skipped. The stepper does not track skipped steps: you leave such a step without `[completed]`.

{{ NgDocActions.demo('StepperLinearDemo') }}

## Alternative label

`[alternativeLabel]="true"` puts the labels under the step icons.

{{ NgDocActions.demo('StepperAlternativeLabelDemo') }}

## Error step

`[error]="true"` on a `mui-step-label` marks the step; use `optional` for the message under it.

{{ NgDocActions.demo('StepperErrorDemo') }}

## Vertical

`orientation="vertical"` and a `mui-step-content` in each step: the content of the active step unfolds under its label.

{{ NgDocActions.demo('StepperVerticalDemo') }}

## Mobile stepper

`mui-mobile-stepper` takes `variant` (`dots`, `text`, `progress`), `steps` and `activeStep`. Its buttons are ReactNode props: give them as `<ng-template reactSlot="nextButton">` and `reactSlot="backButton"`.

{{ NgDocActions.demo('StepperMobileDemo') }}

## Customized stepper

A `mui-step-connector` in the stepper replaces the default connector; style it through its `sx`.

{{ NgDocActions.demo('StepperCustomizedDemo') }}

## Playground

{{ NgDocActions.playground('StepperPlayground') }}

## Angular specifics

- The steps are collected by `mui-stepper`, and the label, button and content by their `mui-step` (ADR 0004): MUI passes each step its index, the active state and the connector. Put `mui-step` directly in `mui-stepper` and the parts directly in `mui-step`; `@for` and `@if` work. Anything else placed directly in them is not rendered.
- A `mui-step-connector` in the stepper replaces the default connector.
- A `mui-step-button` holds the step's text (and takes `icon` and `optional`); a `mui-step-label` inside it is not supported, use `mui-step-label` alone for steps that are not clickable.
- Not yet in the demos: custom icons, custom connectors and the progress variant of the customized stepper (they work through the inputs of the parts).

## Accessibility

A stepper with `mui-step-button`s is a tab list (`role="tablist"`, steps `role="tab"`); a stepper without them is an ordered list. Tell the user which step is current in text as well as by color.

## API

`MuiStepper`, `MuiStep`, `MuiStepLabel`, `MuiStepButton`, `MuiStepContent`, `MuiStepConnector`, `MuiStepIcon`, `MuiMobileStepper`. React API: <https://mui.com/material-ui/api/stepper/>.
