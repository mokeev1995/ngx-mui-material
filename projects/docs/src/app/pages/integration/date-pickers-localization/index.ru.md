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

## Смена языка во время работы

Передайте в `withDatePickers()` функцию: она выполняется в контексте внедрения и читается заново, когда меняется сигнал внутри неё. Прочитайте там сигнал вашего i18n-сервиса, и уже показанные пикеры сразу сменят названия месяцев, формат полей, порядок секций и тексты, без перезагрузки страницы. Выбранное значение сохранится.

{% raw %}
```ts
withDatePickers(() => {
  const lang = inject(I18n).lang(); // сигнал
  return {
    dateAdapter: AdapterDayjs,
    adapterLocale: lang,
    localeText: lang === 'ru' ? ruTexts : enTexts,
  };
});
```
{% endraw %}

Локали библиотеки дат (`import 'dayjs/locale/ru'`) загрузите заранее или до смены языка. Сообщения валидации меняются так же: см. [Валидация](/integration/date-pickers-validation).
