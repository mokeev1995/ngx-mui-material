Пикеры даты и времени MUI X (Community) находятся в `ngx-mui-material/x-date-pickers`. Им нужны `@mui/x-date-pickers` и библиотека дат; на этом сайте используется dayjs. Команда `ng add ngx-mui-material --packages=x-date-pickers --dateAdapter=dayjs` ставит оба пакета и настраивает провайдер.

Документация MUI: <https://mui.com/x/react-date-pickers/quickstart/>.

## Подключение библиотеки дат

Все пикеры читают даты через адаптер. Зарегистрируйте его один раз через `withDatePickers()` рядом с темой. Фича оборачивает приложение в `LocalizationProvider` MUI и всегда стоит внутри темы, в каком бы порядке вы ни перечислили фичи. Если опции зависят от сигналов, передайте функцию вместо объекта.

{% raw %}
```ts
provideMui(
  withMuiTheme(theme),
  withDatePickers({ dateAdapter: AdapterDayjs, adapterLocale: 'ru' }),
);
```
{% endraw %}

Опции те же, что у `LocalizationProvider`: `dateAdapter`, `adapterLocale`, `dateFormats`, `dateLibInstance` и `localeText`. Локаль dayjs, date-fns, Luxon или Moment нужно загрузить самим (`import 'dayjs/locale/ru'`).

## Первый пикер

Пикер — контрол формы: привяжите `[(value)]`, `formControlName`, `ngModel` или `[formField]`. Значение — объект вашей библиотеки дат или `null`.

{{ NgDocActions.demo('DatePickersQuickstartBasicDemo') }}

## Другая настройка для части страницы

`mui-localization-provider` принимает те же опции и применяет их к пикерам внутри себя. Для всего маршрута используйте `provideMuiScope(withDatePickers(…))`.

{{ NgDocActions.demo('DatePickersQuickstartScopeDemo') }}
