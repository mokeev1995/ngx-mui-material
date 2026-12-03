Пикеры берут язык из двух мест: из локали библиотеки дат (названия месяцев и дней, порядок секций, 12 или 24 часа) и из собственных текстов пикеров (кнопки, aria-подписи) — `localeText`.

Документация MUI: <https://mui.com/x/react-date-pickers/localization/>.

## Локаль библиотеки дат

Загрузите локаль в своём коде (`import 'dayjs/locale/ru'`) и передайте её имя как `adapterLocale` в `withDatePickers()`. Часть страницы может использовать другую через `mui-localization-provider`; в примере рядом три пикера с разными локалями.

{{ NgDocActions.demo('DatePickersLocalizationLocaleDemo') }}

## Тексты пикеров

`localeText` заменяет кнопки и подписи. MUI X поставляет переводы, например `ruRU` из `@mui/x-date-pickers/locales`; передайте часть для пикеров: `ruRU.components.MuiLocalizationProvider.defaultProps.localeText`. Отдельные тексты переопределяются так же.

{% raw %}
```ts
withDatePickers({
  dateAdapter: AdapterDayjs,
  adapterLocale: 'ru',
  localeText: ruRU.components.MuiLocalizationProvider.defaultProps.localeText,
});
```
{% endraw %}

## Форматы

`dateFormats` меняет форматы адаптера, а у каждого пикера есть свой `format`. Формат по умолчанию у поля берётся из локали.
