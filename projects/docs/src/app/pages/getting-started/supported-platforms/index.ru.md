| Зависимость       | Версия                             |
| ----------------- | ---------------------------------- |
| Angular           | 22 и новее, zoneless или с zone.js |
| React, React DOM  | 19 и новее                         |
| Material UI       | 9                                  |
| MUI X (Community) | 9                                  |
| Node.js (сборка)  | 24.15 и новее                      |

Браузеры — те, что поддерживают одновременно [Angular](https://angular.dev/reference/versions#browser-support) и [MUI](https://mui.com/material-ui/getting-started/supported-platforms/).

Серверный рендеринг и пререндеринг поддерживаются (см. «Серверный рендеринг»).

## Матрица совместимости

Каждое изменение проверяется командой `ng add` в новом приложении на Angular 22 и на самом свежем релизе Angular (`latest`), поэтому новый мажор сначала появляется в CI. Точки входа импортируются как `ngx-mui-material/<name>`.

| Точка входа      | Пакет MUI             | Peer-диапазон     | Стабильность пакета MUI |
| ---------------- | --------------------- | ----------------- | ----------------------- |
| `material`       | `@mui/material`       | `^9.0.0`          | стабильный              |
| `lab`            | `@mui/lab`            | `^9.0.0-beta.11`  | beta                    |
| `x-data-grid`    | `@mui/x-data-grid`    | `^9.0.0`          | стабильный              |
| `x-date-pickers` | `@mui/x-date-pickers` | `^9.0.0`          | стабильный              |
| `x-charts`       | `@mui/x-charts`       | `^9.0.0`          | стабильный              |
| `x-tree-view`    | `@mui/x-tree-view`    | `^9.0.0`          | стабильный              |
| `x-scheduler`    | `@mui/x-scheduler`    | `^9.0.0-beta.17`  | beta                    |
| `x-chat`         | `@mui/x-chat`         | `^9.0.0-alpha.23` | alpha                   |

Нужны только пакеты MUI тех точек входа, которые вы импортируете: это необязательные peer-зависимости. Приложение с одной кнопкой отдаёт около 190 КБ JavaScript после gzip (React, MUI и Emotion включены), неиспользуемые точки входа удаляются tree-shaking.
