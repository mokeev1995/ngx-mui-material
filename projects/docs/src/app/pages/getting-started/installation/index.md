`ngx-mui-material` needs Angular 22 or newer and React 19 or newer. The application does not need zone.js.

## With ng add

`ng add ngx-mui-material` will install the packages and configure the application in one step (stage 6 of the roadmap).

## By hand

Install the library, React and Material UI:

```bash
npm install ngx-mui-material ngx-react-interop react react-dom @mui/material @emotion/react @emotion/styled
npm install --save-dev @types/react @types/react-dom
```

Add the providers to `app.config.ts`:

```typescript
import { ApplicationConfig } from '@angular/core';
import { createTheme } from '@mui/material/styles';
import { provideMui, withCssBaseline, withMuiTheme } from 'ngx-mui-material';

export const appConfig: ApplicationConfig = {
  providers: [provideMui(withMuiTheme(createTheme()), withCssBaseline())],
};
```

MUI uses the Roboto font. Add it with `npm install @fontsource/roboto` and import its weights in `styles.scss`, or link it from Google Fonts in `index.html`.

MUI X packages (`@mui/x-data-grid`, `@mui/x-date-pickers` and others) are installed only when you use their components.
