# ngx-mui-material

> [Material UI](https://mui.com/material-ui/) and [MUI X](https://mui.com/x/) components for **zoneless, signal-based Angular 22+** applications, built on [`ngx-react-interop`](https://github.com/mokeev1995/ngx-react-interop).

[![npm](https://img.shields.io/npm/v/ngx-mui-material/beta?label=npm%20%28beta%29)](https://www.npmjs.com/package/ngx-mui-material) [![CI](https://github.com/mokeev1995/ngx-mui-material/actions/workflows/ci.yml/badge.svg)](https://github.com/mokeev1995/ngx-mui-material/actions/workflows/ci.yml) [![license](https://img.shields.io/npm/l/ngx-mui-material)](https://github.com/mokeev1995/ngx-mui-material/blob/main/LICENSE)

> **Status: beta.** The API is complete and covered by tests, and a `1.0.0` release candidate is next. Install the pre-release channel with `npm install ngx-mui-material@beta` (or `@rc` once it is out). Documentation with live examples, in English and Russian: **<https://mokeev1995.github.io/ngx-mui-material/>**.

## Quick start

```bash
ng add ngx-mui-material@beta
```

It installs React, Material UI and the other peer packages, generates `mui-theme.ts`, loads the Roboto font and adds `provideMui(...)` to `app.config.ts`. Options: `--theme=light|dark|system`, `--cssBaseline`, `--font=fontsource|google-fonts|none`, `--icons`, `--formErrors`, `--strictMode`, `--project`.

Prefer to do it by hand? Install the packages (add the `@mui/x-*` packages of the entry points you use, see below):

```bash
npm install ngx-mui-material@beta ngx-react-interop react react-dom @mui/material @emotion/react @emotion/styled @emotion/cache
npm install --save-dev @types/react @types/react-dom
```

Provide MUI once in `app.config.ts`:

```ts
import { ApplicationConfig } from '@angular/core';
import { createTheme } from '@mui/material/styles';
import { provideMui, withCssBaseline, withMuiTheme } from 'ngx-mui-material';

export const appConfig: ApplicationConfig = {
  providers: [provideMui(withMuiTheme(createTheme()), withCssBaseline())],
};
```

Use the components:

```ts
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';

@Component({
  selector: 'app-root',
  imports: [MuiButton, MuiToggleButtonGroup, MuiToggleButton],
  template: `
    <mui-toggle-button-group [exclusive]="true" [(value)]="view" aria-label="View">
      <mui-toggle-button value="list">List</mui-toggle-button>
      <mui-toggle-button value="grid">Grid</mui-toggle-button>
    </mui-toggle-button-group>
    <mui-button variant="contained" (click)="save()">Save</mui-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly view = signal<string | null>('list');
  save() {}
}
```

## Goals

- Every Material UI component and the Community editions of Data Grid, Date and Time Pickers, Charts, Tree View, Scheduler and Chat as Angular components: `<mui-button>`, `<mui-data-grid>`, `<mui-date-picker>`, …
- Signal inputs with MUI's own prop names and types, `model()` for two-way binding (`[(value)]`, `[(paginationModel)]`).
- Form controls that work with Reactive Forms, template-driven forms and Signal Forms out of the box: `formControlName`, `ngModel` or `[formField]` is all you write.
- Content projection and `<ng-template>` slots instead of React children and render props.
- One shared MUI theme for the whole app, set up with `provideMui()`.
- `ng add ngx-mui-material` installs and configures everything.
- Documentation in English and Russian with live examples for every component.

## Requirements

| Package                                | Version         |
| -------------------------------------- | --------------- |
| `@angular/core`                        | ≥ 22 (zoneless) |
| `react`, `react-dom`                   | ≥ 19            |
| `ngx-react-interop`                    | ^1.1.1          |
| `@mui/material`                        | ^9              |
| `@mui/x-*` (optional, per entry point) | ^9              |
| Server rendering                       | supported       |

Everything except Angular is an optional peer dependency: install only what the entry points you import need. Scheduler and Chat are published by MUI as pre-releases, so those two entry points are experimental.

## Entry points

| Import                            | Contents                                           |
| --------------------------------- | -------------------------------------------------- |
| `ngx-mui-material`                | `provideMui`, theme, DOM attributes, forms helpers |
| `ngx-mui-material/material`       | Material UI components                             |
| `ngx-mui-material/number-field`   | Number field (needs `@base-ui/react`)              |
| `ngx-mui-material/lab`            | Material UI Lab                                    |
| `ngx-mui-material/menubar`        | Menubar                                            |
| `ngx-mui-material/router`         | `muiRouterLink`                                    |
| `ngx-mui-material/testing`        | test helpers                                       |
| `ngx-mui-material/x-data-grid`    | Data Grid                                          |
| `ngx-mui-material/x-date-pickers` | Date and Time Pickers                              |
| `ngx-mui-material/x-charts`       | Charts                                             |
| `ngx-mui-material/x-tree-view`    | Tree View                                          |
| `ngx-mui-material/x-scheduler`    | Scheduler (experimental)                           |
| `ngx-mui-material/x-chat`         | Chat (experimental)                                |

## Dates and languages

Date and time pickers take their language from `withDatePickers()`. Give it a function that reads your i18n signal and mounted pickers (month names, field format, texts) and form error messages switch at once, with no page reload. See [Pickers localization](https://mokeev1995.github.io/ngx-mui-material/integration/date-pickers-localization).

## Links

- [Documentation](https://mokeev1995.github.io/ngx-mui-material/) · [Русская версия](https://mokeev1995.github.io/ngx-mui-material/ru/)
- [Changelog](https://github.com/mokeev1995/ngx-mui-material/blob/main/CHANGELOG.md) · [Issues](https://github.com/mokeev1995/ngx-mui-material/issues) · [Security policy](https://github.com/mokeev1995/ngx-mui-material/blob/main/SECURITY.md)

## Contributing

See [CONTRIBUTING.md](https://github.com/mokeev1995/ngx-mui-material/blob/main/CONTRIBUTING.md). Development is test-driven; `npm run verify` runs every quality gate.

## License

[MIT](https://github.com/mokeev1995/ngx-mui-material/blob/main/LICENSE)
