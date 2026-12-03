# ngx-mui-material

> [Material UI](https://mui.com/material-ui/) and [MUI X](https://mui.com/x/) components for **zoneless, signal-based Angular 22+** applications, built on [`ngx-react-interop`](https://github.com/mokeev1995/ngx-react-interop).

> **Status: in development.** Nothing is published yet; the button components are ready. See the [plan](docs/PLAN.md) and the [roadmap](docs/ROADMAP.md).

## Quick start

```bash
ng add ngx-mui-material
```

It installs React, Material UI and the other peer packages, generates `mui-theme.ts`, loads the Roboto font and adds `provideMui(...)` to `app.config.ts`. Options: `--theme=light|dark|system`, `--cssBaseline`, `--font=fontsource|google-fonts|none`, `--icons`, `--formErrors`, `--strictMode`, `--project`.

Prefer to do it by hand? Install the packages:

```bash
npm install ngx-mui-material ngx-react-interop react react-dom @mui/material @emotion/react @emotion/styled @emotion/cache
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

## Entry points (planned)

| Import                            | Contents                                           |
| --------------------------------- | -------------------------------------------------- |
| `ngx-mui-material`                | `provideMui`, theme, DOM attributes, forms helpers |
| `ngx-mui-material/material`       | Material UI components                             |
| `ngx-mui-material/router`         | `muiRouterLink`                                    |
| `ngx-mui-material/testing`        | test helpers                                       |
| `ngx-mui-material/x-data-grid`    | Data Grid                                          |
| `ngx-mui-material/x-date-pickers` | Date and Time Pickers                              |
| `ngx-mui-material/x-charts`       | Charts                                             |
| `ngx-mui-material/x-tree-view`    | Tree View                                          |
| `ngx-mui-material/x-tree-view`    | Tree View                                          |
| `ngx-mui-material/x-scheduler`    | Scheduler (experimental)                           |
| `ngx-mui-material/x-chat`         | Chat (experimental)                                |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Development is test-driven; `npm run verify` runs every quality gate.

## License

[MIT](LICENSE)
