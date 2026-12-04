Pickers take their language from two places: the date library's locale (month and weekday names, the order of the sections, 12 or 24 hours) and the texts of the pickers themselves (buttons, aria labels), called `localeText`.

MUI documentation: <https://mui.com/x/react-date-pickers/localization/>.

## The date library's locale

Load the locale in your code (`import 'dayjs/locale/ru'`) and pass its name as `adapterLocale` to `withDatePickers()`. A part of the page can use another one with `mui-localization-provider`; the demo shows three pickers with different locales next to each other.

{{ NgDocActions.demo('DatePickersLocalizationLocaleDemo') }}

## Texts of the pickers

`localeText` replaces the buttons and the labels. MUI X ships translations, for example `ruRU` from `@mui/x-date-pickers/locales`; pass the part for the pickers: `ruRU.components.MuiLocalizationProvider.defaultProps.localeText`. Single texts can be overridden the same way.

{% raw %}
```ts
withDatePickers({
  dateAdapter: AdapterDayjs,
  adapterLocale: 'ru',
  localeText: ruRU.components.MuiLocalizationProvider.defaultProps.localeText,
});
```
{% endraw %}

## Formats

`dateFormats` changes the formats of the adapter, and each picker has its own `format`. The default format of a field comes from the locale.

## Changing the language at runtime

Pass a function to `withDatePickers()`: it runs in an injection context and is read again whenever a signal in it changes. Read the signal of your i18n service there, and mounted pickers switch month names, field formats, the order of sections and texts at once, with no reload. The selected value stays.

{% raw %}
```ts
withDatePickers(() => {
  const lang = inject(I18n).lang(); // a signal
  return {
    dateAdapter: AdapterDayjs,
    adapterLocale: lang,
    localeText: lang === 'ru' ? ruTexts : enTexts,
  };
});
```
{% endraw %}

Load the date library's locales (`import 'dayjs/locale/ru'`) up front, or before you set the language. Validation messages follow the same way: see [Validation](/integration/date-pickers-validation).
