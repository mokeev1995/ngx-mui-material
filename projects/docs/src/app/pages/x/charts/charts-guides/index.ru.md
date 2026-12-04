Короткие руководства по возможностям, общим для всех графиков. Каждое — рабочий пример; те же темы описаны у MUI: <https://mui.com/x/react-charts/>.

## Легенда

Легенда перечисляет серии. `hideLegend` убирает её, а `slotProps.legend.position` переносит вокруг графика.

{{ NgDocActions.demo('ChartsGuidesLegendDemo') }}

## Подсказка

`slotProps.tooltip.trigger` решает, что открывает подсказку: `item` показывает одно значение, `axis` — все серии в позиции указателя.

{{ NgDocActions.demo('ChartsGuidesTooltipDemo') }}

## Оси

`xAxis` и `yAxis` принимают массивы описаний осей: шкала, подписи, данные и границы (`min`, `max`).

{{ NgDocActions.demo('ChartsGuidesAxesDemo') }}

## Набор данных

Передайте строки в `dataset` и ссылайтесь на их поля через `dataKey` вместо повторяющихся массивов.

{{ NgDocActions.demo('ChartsGuidesDatasetDemo') }}

## Подсветка

`axisHighlight` рисует направляющую под указателем: линию, полосу или ничего для каждой оси.

{{ NgDocActions.demo('ChartsGuidesHighlightDemo') }}

## Панель инструментов

`showToolbar` добавляет панель с действиями экспорта графика.

{{ NgDocActions.demo('ChartsGuidesToolbarDemo') }}

## Локализация

`localeText` заменяет тексты графика, например сообщение о пустых данных.

{{ NgDocActions.demo('ChartsGuidesLocalizationDemo') }}

## Доступность

У графика есть доступное имя (`desc`), а по области построения можно перемещаться с клавиатуры, пока не задан `disableKeyboardNavigation`. Цвет не единственный носитель смысла, если у серий есть подписи и показана легенда.

## Выделение области (brush)

Выделение (`brushConfig`) относится к возможностям масштабирования пакета Pro; см. страницу «Графики: Pro и Premium».

## Производительность

Для большого числа точек включите `skipAnimation`, используйте `renderer="svg-batch"` у столбчатых графиков, и держите ссылки `series` и `xAxis` стабильными: создавайте их один раз, а не в шаблоне.

## Content Security Policy

Графики используют Emotion, как и вся библиотека: предоставьте Angular `CSP_NONCE`, и `withStyledEngine` передаст тот же nonce стилям графиков. См. руководство по движку стилей.

## Интеграция с Data Grid

График и `mui-data-grid` могут брать одни и те же строки: передайте строки таблицы в `dataset` и используйте `dataKey` в сериях, тогда один массив питает оба компонента.
