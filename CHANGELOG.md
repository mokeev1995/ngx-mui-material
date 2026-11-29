# Changelog

All notable changes to `ngx-mui-material` are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- `VERSION` constant.
- `provideMui(...features)` and `provideMuiScope(...features)` (route-level overrides) on top of `ngx-react-interop`; features `withMuiTheme(theme | () => theme)` (reactive, no remount), `withCssBaseline()`, `withStyledEngine({ injectFirst, key })` (Emotion cache with Angular's `CSP_NONCE`; `injectFirst` puts all MUI styles, global ones included, before the app's styles). Features apply in a fixed order whatever the argument order.
- `injectMuiTheme()` and `muiMediaQuery(query | (theme) => query)` (Angular counterpart of `useMediaQuery`, `false` on the server).
- `MUI_DOM_ATTRIBUTES` / `MuiDomAttributes`: `id`, `aria-*`, `title`, `tabindex`, `role`, `data-testid` move from a wrapper's host to the MUI element; `MUI_MANUAL_DOM_ATTRIBUTES` lets a wrapper place them itself. `[muiProps]` (`MuiProps`) passes any other prop.
- Form control primitives: `MuiFormControlBinding` host directive + `provideMuiValueHost()` (Reactive and template-driven forms without extra attributes; Signal Forms bind through `FormValueControl` / `FormCheckboxControl`), `injectMuiFieldState()` (disabled, read-only, required, pending, error and message from all form APIs) and `withMuiFormErrors({ messages, showWhen })`.
- `ngx-mui-material/testing`: `provideMuiTesting(...features)` (no transitions or ripples, `act()` environment, StrictMode) and `muiTestingTheme(theme)`.
- `ngx-mui-material/material` entry point with the button components: `MuiButton` (`mui-button`), `MuiIconButton`, `MuiButtonBase`, `MuiButtonGroup`, `MuiFab`, `MuiToggleButton` and `MuiToggleButtonGroup`. Every MUI prop is an input; `startIcon`/`endIcon` take `<ng-template reactSlot>`; buttons inside a group get the group's settings and their first / middle / last position, also with `@for`. `MuiToggleButtonGroup` is a form control (`[(value)]`, `formControlName`, `ngModel`, `[formField]`).
- `ng add ngx-mui-material`: installs the peer packages (versions from the library's own peer ranges), generates `mui-theme.ts` (`light` / `dark` / `system`), adds `provideMui(withMuiTheme, withCssBaseline, withMuiFormErrors)` to `app.config.ts` (and StrictMode on request), loads Roboto (Fontsource or Google Fonts) and optionally installs `@mui/icons-material`. Idempotent; rejects non-standalone applications and Angular older than 22.
- Text fields in `ngx-mui-material/material`: `MuiTextField`, `MuiInputBase`, `MuiInput`, `MuiFilledInput`, `MuiOutlinedInput` and `MuiTextareaAutosize` are form controls (`[(value)]`, `formControlName`, `ngModel`, `[formField]`): validation error as helper text, required asterisk, `disabled`, `readonly` and a progress indicator while `pending` follow the form. `MuiFormControl`, `MuiFormHelperText`, `MuiInputLabel`, `MuiInputAdornment` and `MuiFormLabel` complete the set. `TextField` takes `startAdornment` / `endAdornment` as a string or `<ng-template reactSlot>`; `id` and `aria-*` of the host go to the native `<input>`. `MuiNumberField` is not provided: `@mui/material` has no `NumberField`.
- Forms guide (sections 1-7), Text Field and Textarea Autosize pages in English and Russian.
- Release workflow with npm Trusted Publishing (OIDC).

### Fixed

- A collectable child (`ɵcollectableChild`) that mounts itself now renders its projected content.
