# ngx-mui-material

> [Material UI](https://mui.com/material-ui/) and [MUI X](https://mui.com/x/) components for **zoneless, signal-based Angular 22+** applications, built on [`ngx-react-interop`](https://github.com/mokeev1995/ngx-react-interop).

> **Status: in development.** Nothing is published yet. See the [plan](docs/PLAN.md) and the [roadmap](docs/ROADMAP.md).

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
| `ngx-react-interop`                    | ^1.0.0          |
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
| `ngx-mui-material/x-scheduler`    | Scheduler (experimental)                           |
| `ngx-mui-material/x-chat`         | Chat (experimental)                                |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Development is test-driven; `npm run verify` runs every quality gate.

## License

[MIT](LICENSE)
