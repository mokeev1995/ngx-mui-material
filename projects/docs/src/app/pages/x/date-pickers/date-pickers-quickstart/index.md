The date and time pickers of MUI X (Community) live in `ngx-mui-material/x-date-pickers`. They need `@mui/x-date-pickers` and a date library; this site uses dayjs. `ng add ngx-mui-material --packages=x-date-pickers --dateAdapter=dayjs` installs both and sets up the provider.

MUI documentation: <https://mui.com/x/react-date-pickers/quickstart/>.

## Set up the date library

Every picker reads dates through an adapter. Register it once with `withDatePickers()` next to the theme. It wraps the app in MUI's `LocalizationProvider`, always inside the theme, whatever the order of the features. Pass a function instead of an object when the options depend on signals.

{% raw %}
```ts
provideMui(
  withMuiTheme(theme),
  withDatePickers({ dateAdapter: AdapterDayjs, adapterLocale: 'ru' }),
);
```
{% endraw %}

The options are those of `LocalizationProvider`: `dateAdapter`, `adapterLocale`, `dateFormats`, `dateLibInstance` and `localeText`. A locale of dayjs, date-fns, Luxon or Moment has to be loaded by your code (`import 'dayjs/locale/ru'`).

## First picker

A picker is a form control: bind `[(value)]`, `formControlName`, `ngModel` or `[formField]`. The value is an object of your date library, or `null`.

{{ NgDocActions.demo('DatePickersQuickstartBasicDemo') }}

## A different setup for a part of the page

`mui-localization-provider` takes the same options and applies them to the pickers inside it. For a whole route use `provideMuiScope(withDatePickers(…))` instead.

{{ NgDocActions.demo('DatePickersQuickstartScopeDemo') }}
