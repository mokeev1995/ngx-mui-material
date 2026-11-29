All components share one MUI theme. Create it with MUI's `createTheme` and pass it to `withMuiTheme`:

```typescript
import { createTheme } from '@mui/material/styles';
import { provideMui, withMuiTheme } from 'ngx-mui-material';

const theme = createTheme({ palette: { primary: { main: '#00695c' } } });

provideMui(withMuiTheme(theme));
```

Pass a function to change the theme at run time. It runs in an injection context and is evaluated again when the signals it reads change; the components keep their state:

```typescript
provideMui(withMuiTheme(() => (inject(Settings).compact() ? compactTheme : theme)));
```

Read the theme in Angular code with `injectMuiTheme()`, a signal. A route can use its own theme with `provideMuiScope(withMuiTheme(otherTheme))` in the route's `providers`.

Everything about the theme object itself (palette, typography, spacing, component defaults) is in the [MUI theming guide](https://mui.com/material-ui/customization/theming/).
