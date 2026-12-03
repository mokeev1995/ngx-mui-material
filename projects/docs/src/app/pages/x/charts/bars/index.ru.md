`mui-bar-chart` сравнивает значения по длине столбцов. Данные передаются через inputs: `series` (значения), `xAxis` и `yAxis` (оси) или `dataset`, который читается по ключам. Импорт — из `ngx-mui-material/x-charts`.

Документация MUI: <https://mui.com/x/react-charts/bars/>.

## Основы

У каждого ряда есть массив `data`, у оси категорий — `scaleType: 'band'` и по подписи на значение. Без `width` график берёт ширину родителя; `height` задайте явно.

{{ NgDocActions.demo('BarsBasicDemo') }}

## Размер столбцов

`categoryGapRatio` — пустое место между группами, `barGapRatio` — между столбцами одной группы. Оба задаются у оси категорий.

{{ NgDocActions.demo('BarsSizeDemo') }}

## Стопки

Ряды с одинаковой строкой `stack` рисуются друг над другом. `stackOffset` задаёт способ: `none` складывает значения, `expand` растягивает стопку до 100 %, `diverging` уводит отрицательные значения ниже нуля.

{{ NgDocActions.demo('BarsStackingDemo') }}

## Ориентация

`layout="horizontal"` рисует столбцы слева направо. Ось категорий тогда переходит в `yAxis`.

{{ NgDocActions.demo('BarsLayoutDemo') }}

## Оформление

`grid` рисует линии сетки, `borderRadius` скругляет концы столбцов, а `colorMap` у оси красит столбец по значению или категории. Остальное — через `sx` и классы `MuiBarChart-*`.

{{ NgDocActions.demo('BarsCustomizationDemo') }}

## Подписи

`barLabel: 'value'` пишет значение на каждом столбце. Функция возвращает свой текст или `null`, чтобы пропустить столбец; `barLabelPlacement: 'outside'` выносит подпись за конец столбца.

{{ NgDocActions.demo('BarsLabelsDemo') }}

## Клики

`(itemClick)` выдаёт нажатый столбец: `{ type, seriesId, dataIndex }`. `(axisClick)` выдаёт категорию под указателем со значениями всех рядов, даже между столбцами. DOM-событие не передаётся: если оно нужно, слушайте `(click)` на элементе.

{{ NgDocActions.demo('BarsClickDemo') }}

## Анимация

При смене данных столбцы плавно переходят к новым значениям. `[skipAnimation]="true"` отключает анимацию; MUI отключает её и для пользователей, которые просят меньше движения.

{{ NgDocActions.demo('BarsAnimationDemo') }}

## Производительность

Для сотен столбцов `renderer="svg-batch"` рисует ряд несколькими путями вместо элемента на столбец. Работа с указателем не меняется.

{{ NgDocActions.demo('BarsPerformanceDemo') }}

## Композиция

Композиция графиков, осей и легенды в собственном SVG — тема страницы [композиции](https://mui.com/x/react-charts/composition/) следующего этапа библиотеки: пока элемент графика не принимает SVG-детей.

## Особенности Angular

- Inputs сохраняют имена и типы MUI (`BarChartProps`); чтобы обновить данные, передайте новый массив — график перерисуется на месте.
- `[(highlightedItem)]`, `[(highlightedAxis)]`, `[(hiddenItems)]`, `[(tooltipItem)]` и `[(tooltipAxis)]` — двусторонние. Без привязки график ведёт это состояние сам; чтобы только следить за ним, достаточно события, например `(tooltipItemChange)`.
- `id` и `aria-*` на элементе попадают на SVG графика; `title` и `desc` описывают график.
