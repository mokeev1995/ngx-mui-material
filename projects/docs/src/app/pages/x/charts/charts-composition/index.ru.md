Готовые компоненты (`mui-bar-chart`, `mui-line-chart` …) рисуют всё сами. Если нужна другая раскладка, соберите график из частей: контейнер хранит данные, графики их рисуют, а оси, сетку, опорные линии и подсказку вы расставляете в нужном порядке.

Документация MUI: <https://mui.com/x/react-charts/composition/>.

## Контейнер

`mui-charts-container` принимает настройки графика (`series`, `xAxis`, `yAxis`, `width`, `height` …) и рисует SVG. Нужные части кладутся внутрь: графики (`mui-bar-plot`, `mui-line-plot`, `mui-area-plot`, `mui-mark-plot`, `mui-scatter-plot`, `mui-pie-plot`), `mui-charts-x-axis`, `mui-charts-y-axis`, `mui-charts-grid`, `mui-charts-reference-line`, `mui-charts-axis-highlight`, `mui-charts-clip-path` и `mui-charts-tooltip`. Это SVG-элементы, поэтому контейнер собирает их и рисует внутри SVG в порядке шаблона (ADR 0004, 0009); `@if` и `@for` добавляют и убирают их на месте.

{{ NgDocActions.demo('ChartsCompositionContainerDemo') }}

## Провайдер данных, обёртка и поверхность

`mui-charts-container` — это провайдер данных и поверхность в одном. Разделите их, когда данные графика нужны чему-то, что не SVG, например HTML-легенде: `mui-charts-data-provider` хранит данные, `mui-charts-wrapper` раскладывает HTML вокруг графика (`legendPosition`, `legendDirection`), `mui-charts-legend` — легенда, `mui-charts-surface` — SVG, в котором рисуются графики.

{{ NgDocActions.demo('ChartsCompositionProviderDemo') }}

## Линии, области и маркеры

Три слоя линейного графика — это три части: `mui-area-plot`, `mui-line-plot` и `mui-mark-plot`. Их порядок в шаблоне — порядок наложения.

{{ NgDocActions.demo('ChartsCompositionLinesDemo') }}

## Точечный график

{{ NgDocActions.demo('ChartsCompositionScatterDemo') }}

## Круговая диаграмма

{{ NgDocActions.demo('ChartsCompositionPieDemo') }}

## Опорные линии и подсветка

`mui-charts-reference-line` рисует линию на значении `x` или `y` с необязательной подписью `label`. `mui-charts-axis-highlight` отмечает значение оси под указателем.

{{ NgDocActions.demo('ChartsCompositionReferenceDemo') }}

## Особенности Angular

- **Порядок.** Части рисуются в порядке шаблона. Часть во вложенном компоненте контейнера тоже находится.
- **Только в поверхности.** Графики, оси, сетка, опорные линии, подсветка оси и clip path нуждаются в SVG: вне `mui-charts-container` или `mui-charts-surface` они бросают понятную ошибку. Легенда и подсказка — это HTML, они работают внутри провайдера данных или контейнера.
- **Состояние.** `tooltipItem`, `highlightedItem` и остальные входы состояния работают как на страницах графиков: без значения график ведёт состояние сам; `[(highlightedItem)]` отдаёт управление вам.
- **Больше ничего внутри.** Всё, что лежит прямо в контейнере или поверхности и не является этими частями, не рисуется.

## Доступность

Поверхность принимает `title` и `desc`: они становятся доступным именем и описанием графика. Задавайте их, когда собираете график сами: сами по себе графики не озвучиваются.
