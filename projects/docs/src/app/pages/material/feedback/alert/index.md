An alert tells the user about something that needs attention: a result, a warning, an error. `mui-alert` renders MUI's `Alert`; `mui-alert-title` is its heading.

MUI documentation: <https://mui.com/material-ui/react-alert/>.

## Basic alerts

`severity` sets the color and the icon: `error`, `warning`, `info` or `success`.

{{ NgDocActions.demo('AlertBasicDemo') }}

## Description

Put a `mui-alert-title` before the text for a heading.

{{ NgDocActions.demo('AlertDescriptionDemo') }}

## Actions

`[closable]="true"` adds the close button; `(closed)` reports a click on it. Any other action is an `<ng-template reactSlot="action">`.

{{ NgDocActions.demo('AlertActionsDemo') }}

## Icons

The `icon` slot replaces the icon of the severity; `[icon]="false"` removes it. `iconMapping` changes the icon of a severity for every alert you render.

{{ NgDocActions.demo('AlertIconsDemo') }}

## Variants and color

`variant` is `standard`, `outlined` or `filled`; `color` overrides the color of the severity.

{{ NgDocActions.demo('AlertVariantsDemo') }}

## Dismissing

MUI's page animates the removal with `Collapse`. Here the alert is removed with `@if`; a transition wrapper will come with the Transitions stage.

{{ NgDocActions.demo('AlertDismissDemo') }}

## Transition

Wrap the alert in `mui-collapse` and drive `[in]` yourself: the alert folds away instead of vanishing.

{{ NgDocActions.demo('AlertTransitionDemo') }}

## Playground

{{ NgDocActions.playground('AlertPlayground') }}

## Angular specifics

- MUI shows the close button whenever `onClose` is set, and `(closed)` is always an output, so the button appears only with `[closable]="true"`.
- `action` and `icon` take a string or an `<ng-template reactSlot="name">`.
- The alert has `role="alert"`: screen readers announce it when it appears. Add it to the page when the message is ready, not before.

## Accessibility

Do not rely on color alone: the text must say what happened. Give a close button an accessible name with `closeText` when the language is not English.

## API

`MuiAlert`, `MuiAlertTitle`. React API: <https://mui.com/material-ui/api/alert/>, <https://mui.com/material-ui/api/alert-title/>.
