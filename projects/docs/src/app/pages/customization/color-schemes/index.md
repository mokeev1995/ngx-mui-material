Keep a light and a dark theme and choose between them with a signal of a service:

```typescript
@Injectable({ providedIn: 'root' })
export class ColorScheme {
  readonly dark = muiMediaQuery('(prefers-color-scheme: dark)');
}

const light = createTheme({ palette: { mode: 'light' } });
const dark = createTheme({ palette: { mode: 'dark' } });

provideMui(
  withMuiTheme(() => (inject(ColorScheme).dark() ? dark : light)),
  withCssBaseline({ enableColorScheme: true }),
);
```

In practice the setting also lets the user override the system preference. These docs do exactly that: their theme toggle switches the MUI theme of every demo.

Themes built on CSS variables (`colorSchemes`) and `injectColorScheme()` come in stage 17.
