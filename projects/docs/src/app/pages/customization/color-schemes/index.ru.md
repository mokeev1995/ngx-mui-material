Создайте светлую и тёмную темы и выбирайте между ними сигналом сервиса:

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

Обычно настройка ещё позволяет пользователю переопределить системную. Так устроена и эта документация: переключатель темы меняет тему MUI во всех примерах.

Темы на CSS-переменных (`colorSchemes`) и `injectColorScheme()` появятся на этапе 17.
