Для `ngx-mui-material` нужны Angular 22+ и React 19+. zone.js приложению не нужен.

## Через ng add

`ng add ngx-mui-material` поставит пакеты и настроит приложение одной командой (этап 6 roadmap).

## Вручную

Установите библиотеку, React и Material UI:

```bash
npm install ngx-mui-material ngx-react-interop react react-dom @mui/material @emotion/react @emotion/styled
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
