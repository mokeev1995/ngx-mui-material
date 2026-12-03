`mui-line-chart` показывает, как значения меняются вдоль непрерывной оси, обычно времени. С заливкой под линиями это график с областями.

Документация MUI: <https://mui.com/x/react-charts/lines/>.

## Основы

Ряд — массив чисел, по одному на значение по x. Здесь значения берутся из `dataset`: каждый ряд читает свою колонку через `dataKey`, ось так же читает подписи.

{{ NgDocActions.demo('LinesBasicDemo') }}

### Области и стопки

`area: true` заливает место под линией; ряды с одинаковым `stack` складываются. `showMark: false` прячет точки.

{{ NgDocActions.demo('LinesAreaDemo') }}

## Неполные данные

Значение `null` оставляет разрыв в линии. `connectNulls: true` соединяет соседние точки.

{{ NgDocActions.demo('LinesPartialDemo') }}

## Клики

У линейного графика четыре outputs: `(markClick)`, `(lineClick)` и `(areaClick)` выдают ряд (а для точки — и её индекс), `(axisClick)` — значение x под указателем.

{{ NgDocActions.demo('LinesClickDemo') }}

## Оформление

`curve` задаёт интерполяцию ряда (`linear`, `monotoneX`, `natural`, `step` …), `baseline` — нижнюю границу области, `grid` — линии сетки. Части оформляются через `sx` и классы `MuiLineChart-line`, `MuiLineChart-area`, `MuiLineChart-mark`.

{{ NgDocActions.demo('LinesStylingDemo') }}

## Анимация

Линии плавно перетекают к новым значениям; `[skipAnimation]="true"` отключает анимацию.

{{ NgDocActions.demo('LinesAnimationDemo') }}

## Композиция

Композиция графиков, осей и легенды в собственном SVG — тема страницы [композиции](https://mui.com/x/react-charts/composition/) следующего этапа библиотеки: пока элемент графика не принимает SVG-детей.

## Особенности Angular

Inputs и двусторонние привязки те же, что у `mui-bar-chart`: `[(highlightedItem)]`, `[(highlightedAxis)]`, `[(hiddenItems)]`, `[(tooltipItem)]`, `[(tooltipAxis)]`.
