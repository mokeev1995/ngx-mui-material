Для `ngx-mui-material` нужны Angular 22+ и React 19+. zone.js приложению не нужен.

## Через ng add

Выполните в standalone-приложении Angular:

```bash
ng add ngx-mui-material
```

Схематик проверяет, что проект — standalone-приложение на Angular 22+, и затем:

- добавляет React, Material UI, Emotion и `ngx-react-interop` в `dependencies`, типы React — в `devDependencies` и запускает установку;
- создаёт `src/app/mui-theme.ts` с темой и добавляет `provideMui(withMuiTheme(muiTheme), …)` в `app.config.ts`;
- подключает шрифт Roboto;
- повторный запуск ничего не меняет.

| Опция           | Значения                             | По умолчанию | Действие                                                   |
| --------------- | ------------------------------------ | ------------ | ---------------------------------------------------------- |
| `--project`     | имя приложения                       | единственное | приложение для настройки                                   |
| `--theme`       | `light`, `dark`, `system`            | `light`      | цветовая схема созданной темы                              |
| `--cssBaseline` | `true`, `false`                      | `true`       | добавляет `withCssBaseline()`                              |
| `--font`        | `fontsource`, `google-fonts`, `none` | `fontsource` | стили `@fontsource/roboto` или ссылки в `index.html`       |
| `--icons`       | `true`, `false`                      | `false`      | ставит `@mui/icons-material`                               |
| `--formErrors`  | `true`, `false`                      | `true`       | добавляет `withMuiFormErrors()` с сообщениями по умолчанию |
| `--strictMode`  | `true`, `false`                      | `false`      | рендерит React-дерево в StrictMode                         |

## Вручную

Установите библиотеку, React и Material UI:

```bash
npm install ngx-mui-material ngx-react-interop react react-dom @mui/material @emotion/react @emotion/styled @emotion/cache
npm install --save-dev @types/react @types/react-dom
```

Добавьте провайдеры в `app.config.ts`:

```typescript
import { ApplicationConfig } from '@angular/core';
import { createTheme } from '@mui/material/styles';
import { provideMui, withCssBaseline, withMuiTheme } from 'ngx-mui-material';

export const appConfig: ApplicationConfig = {
  providers: [provideMui(withMuiTheme(createTheme()), withCssBaseline())],
};
```

MUI использует шрифт Roboto. Поставьте его через `npm install @fontsource/roboto` и импортируйте начертания в `styles.scss` или подключите из Google Fonts в `index.html`.

Пакеты MUI X (`@mui/x-data-grid`, `@mui/x-date-pickers` и другие) ставятся, только если нужны их компоненты.
