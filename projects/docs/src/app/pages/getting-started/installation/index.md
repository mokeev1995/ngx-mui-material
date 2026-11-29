`ngx-mui-material` needs Angular 22 or newer and React 19 or newer. The application does not need zone.js.

## With ng add

Run it in a standalone Angular application:

```bash
ng add ngx-mui-material
```

The schematic checks that the project is a standalone application on Angular 22 or newer, then:

- adds React, Material UI, Emotion and `ngx-react-interop` to `dependencies` and the React type packages to `devDependencies`, and starts the install;
- generates `src/app/mui-theme.ts` with your theme and adds `provideMui(withMuiTheme(muiTheme), …)` to `app.config.ts`;
- loads the Roboto font;
- running it again changes nothing.

| Option          | Values                               | Default      | Effect                                                |
| --------------- | ------------------------------------ | ------------ | ----------------------------------------------------- |
| `--project`     | application name                     | the only one | the application to configure                          |
| `--theme`       | `light`, `dark`, `system`            | `light`      | color scheme of the generated theme                   |
| `--cssBaseline` | `true`, `false`                      | `true`       | adds `withCssBaseline()`                              |
| `--font`        | `fontsource`, `google-fonts`, `none` | `fontsource` | `@fontsource/roboto` styles, or links in `index.html` |
| `--icons`       | `true`, `false`                      | `false`      | installs `@mui/icons-material`                        |
| `--formErrors`  | `true`, `false`                      | `true`       | adds `withMuiFormErrors()` with the default messages  |
| `--strictMode`  | `true`, `false`                      | `false`      | renders the React tree in StrictMode                  |

## By hand

Install the library, React and Material UI:

```bash
npm install ngx-mui-material ngx-react-interop react react-dom @mui/material @emotion/react @emotion/styled @emotion/cache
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
