`mui-spark-line-chart` — маленький график без осей и легенды, чтобы стоять рядом с текстом или в ячейке таблицы. Принимает один массив чисел в `data`.

Документация MUI: <https://mui.com/x/react-charts/sparkline/>.

## Основы

`plotType="bar"` меняет линию на столбцы.

{{ NgDocActions.demo('SparklineBasicDemo') }}

## Линия

`area` заливает место под линией, `curve` задаёт интерполяцию.

{{ NgDocActions.demo('SparklineLineDemo') }}

## Взаимодействие

`showTooltip` и `showHighlight` включают подсказку и выделение; `valueFormatter` форматирует значение в подсказке.

{{ NgDocActions.demo('SparklineInteractionDemo') }}

## Оси

Значения x — 0, 1, 2 …, если `xAxis` не задаёт другие (один объект оси, не массив). `yAxis` с `min` и `max` фиксирует диапазон, чтобы несколько спарклайнов были в одном масштабе.

{{ NgDocActions.demo('SparklineAxisDemo') }}

## Цвет

`color` принимает цвет или функцию от цветовой схемы (`'light'` или `'dark'`).

{{ NgDocActions.demo('SparklineColorDemo') }}

## Толщина линии

Толстая линия обрезается по краям графика; `disableClipping` показывает её целиком.

{{ NgDocActions.demo('SparklineWidthDemo') }}
