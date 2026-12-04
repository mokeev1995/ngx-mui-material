| Dependency        | Version                               |
| ----------------- | ------------------------------------- |
| Angular           | 22 or newer, zoneless or with zone.js |
| React, React DOM  | 19 or newer                           |
| Material UI       | 9                                     |
| MUI X (Community) | 9                                     |
| Node.js (build)   | 24.15 or newer                        |

Browsers: the ones [Angular](https://angular.dev/reference/versions#browser-support) and [MUI](https://mui.com/material-ui/getting-started/supported-platforms/) both support.

Server rendering and prerendering are supported (see _Server rendering_).

## Compatibility matrix

Every change is checked by `ng add` in a fresh application on Angular 22 and on the newest Angular release (`latest`), so a new major shows up in CI first. Entry points are imported as `ngx-mui-material/<name>`.

| Entry point      | MUI package           | Peer range        | Stability of the MUI package |
| ---------------- | --------------------- | ----------------- | ---------------------------- |
| `material`       | `@mui/material`       | `^9.0.0`          | stable                       |
| `lab`            | `@mui/lab`            | `^9.0.0-beta.11`  | beta                         |
| `x-data-grid`    | `@mui/x-data-grid`    | `^9.0.0`          | stable                       |
| `x-date-pickers` | `@mui/x-date-pickers` | `^9.0.0`          | stable                       |
| `x-charts`       | `@mui/x-charts`       | `^9.0.0`          | stable                       |
| `x-tree-view`    | `@mui/x-tree-view`    | `^9.0.0`          | stable                       |
| `x-scheduler`    | `@mui/x-scheduler`    | `^9.0.0-beta.17`  | beta                         |
| `x-chat`         | `@mui/x-chat`         | `^9.0.0-alpha.23` | alpha                        |

Only the MUI packages of the entry points you import are needed: they are optional peer dependencies. An application that uses one button ships about 190 kB of gzipped JavaScript (React, MUI and Emotion included), and unused entry points are tree-shaken out.
