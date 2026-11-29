Все компоненты используют одну тему MUI. Создайте её функцией `createTheme` из MUI и передайте в `withMuiTheme`:

```typescript
import { createTheme } from '@mui/material/styles';
import { provideMui, withMuiTheme } from 'ngx-mui-material';

const theme = createTheme({ palette: { primary: { main: '#00695c' } } });

provideMui(withMuiTheme(theme));
```

Чтобы менять тему во время работы, передайте функцию. Она выполняется в injection context и пересчитывается, когда меняются прочитанные в ней сигналы; состояние компонентов при этом сохраняется:

```typescript
provideMui(withMuiTheme(() => (inject(Settings).compact() ? compactTheme : theme)));
```

В Angular-коде тема доступна сигналом `injectMuiTheme()`. Маршрут может использовать свою тему: `provideMuiScope(withMuiTheme(otherTheme))` в `providers` маршрута.

Всё о самом объекте темы (палитра, типографика, отступы, значения по умолчанию) — в [руководстве MUI](https://mui.com/material-ui/customization/theming/).
