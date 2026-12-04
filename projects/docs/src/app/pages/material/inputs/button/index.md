Buttons start an action with one click: submit a form, open a dialog, save a change. `mui-button` renders the Material UI `Button`; `mui-icon-button` is the round button with only an icon, and `mui-button-base` is the unstyled base for your own buttons.

MUI documentation: <https://mui.com/material-ui/react-button/>.

## Basic button

There are three variants: `text` (the default), `contained` and `outlined`.

{{ NgDocActions.demo('ButtonBasicDemo') }}

## Text button

For less important actions, such as those in dialogs and cards. With `href`, the button renders a link.

{{ NgDocActions.demo('ButtonTextDemo') }}

## Contained button

The main action of a screen. `[disableElevation]="true"` removes the shadow.

{{ NgDocActions.demo('ButtonContainedDemo') }}

## Outlined button

Medium emphasis: important, but not the main action.

{{ NgDocActions.demo('ButtonOutlinedDemo') }}

## Handling clicks

There is no `click` output: bind the native `(click)` event on `mui-button`. MUI renders inside the element, so DOM events bubble to it as usual and fire once.

{{ NgDocActions.demo('ButtonHandlingClicksDemo') }}

## Color

Any palette color of the theme: `primary`, `secondary`, `success`, `error`, `info`, `warning`, or your own.

{{ NgDocActions.demo('ButtonColorDemo') }}

## Sizes

`small`, `medium` (the default) and `large`.

{{ NgDocActions.demo('ButtonSizesDemo') }}

## Buttons with icons and label

`startIcon` and `endIcon` take any Angular template: `<ng-template reactSlot="startIcon">…</ng-template>`.

{{ NgDocActions.demo('ButtonIconsDemo') }}

## Icon button

`mui-icon-button` holds only an icon, so give it an accessible name with `aria-label`. It also has `color`, `size`, `edge` and `loading`.

{{ NgDocActions.demo('ButtonIconButtonDemo') }}

## File upload

A hidden `<input type="file">` next to the button opens the file dialog: the button calls `input.click()` through a template reference. It stays a real `<button>`, which keyboard and screen reader users can reach.

{{ NgDocActions.demo('ButtonFileUploadDemo') }}

## Loading

`[loading]="true"` disables the button and shows a progress indicator. `loadingPosition` puts it at the `start` or the `end` (in place of the icon), `loadingIndicator` replaces it.

{{ NgDocActions.demo('ButtonLoadingDemo') }}

## Customization

Style a single button with `sx`, or all buttons with the theme (see the Theming guide). `class` on `mui-button` does not reach the button: the host element only wraps it (`display: contents`); use `className`.

{{ NgDocActions.demo('ButtonCustomizationDemo') }}

## Complex button

`mui-button-base` is a button without Material styles: focus, ripple and keyboard handling, nothing else. Build your own buttons on it.

{{ NgDocActions.demo('ButtonComplexDemo') }}

## Router links

Navigation with the Angular router comes with the `muiRouterLink` directive (stage 18). Until then, use `href` for plain links.

## Playground

{{ NgDocActions.playground('ButtonPlayground') }}

{{ NgDocActions.playground('IconButtonPlayground') }}

## Third-party routing library

A button that navigates uses the Angular router, not a React one: add `muiRouterLink` and the button renders as a link with client-side navigation. See [Router links](/integration/router-links).

## Angular specifics

- Every MUI prop is an input with the same name and type: `[variant]`, `[color]`, `[sx]`, `[slotProps]`… Boolean props are bound as properties: `[disabled]="true"`.
- `id`, `aria-*`, `title`, `tabindex`, `role` and `data-testid` on `mui-button` move to the rendered `<button>`. Bind them as attributes or inputs (`aria-label="Save"`, `[aria-label]="label"`), not with `[attr.aria-label]`.
- Any other prop that has no input, for example `form` or `name`, goes through `[muiProps]="{ … }"`.

## Accessibility

A button needs a name: its text, or `aria-label` when it has only an icon. Keep `href` buttons for navigation and `(click)` buttons for actions.

## API

`MuiButton`, `MuiIconButton`, `MuiButtonBase`. React API: <https://mui.com/material-ui/api/button/>.
