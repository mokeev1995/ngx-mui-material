`mui-gauge` показывает одно значение на дуге между `valueMin` и `valueMax` (по умолчанию 0 и 100). `mui-gauge-container` — та же шкала, но пустая: из неё собирают свою шкалу по частям.

Документация MUI: <https://mui.com/x/react-charts/gauge/>.

## Основы

{{ NgDocActions.demo('GaugeBasicDemo') }}

## Дуга

`startAngle` и `endAngle` (градусы, 0 сверху, по часовой стрелке) задают дугу, `innerRadius` и `outerRadius` — её толщину, `cornerRadius` — концы.

{{ NgDocActions.demo('GaugeArcDemo') }}

## Текст

`text` заменяет значение в центре: строка или функция от `{ value, valueMin, valueMax }`.

{{ NgDocActions.demo('GaugeTextDemo') }}

## Оформление дуги

У частей есть классы `MuiGauge-valueArc`, `MuiGauge-referenceArc` и `MuiGauge-valueText`; они доступны из `sx`. `sx` принимает и функцию от темы.

{{ NgDocActions.demo('GaugeDesignDemo') }}

## Свои элементы

`mui-gauge-container` сам ничего не рисует: положите в него `mui-gauge-reference-arc`, `mui-gauge-value-arc` и `mui-gauge-value-text` в том порядке, в каком их рисовать. Части — это SVG, поэтому контейнер собирает их и рисует внутри своего SVG; добавлять и убирать их можно через `@if`, как любые элементы. Своих стрелок на React-хуках MUI в Angular пока нет.

{{ NgDocActions.demo('GaugeContainerDemo') }}

## Доступность

У шкалы роль `meter` с `aria-valuenow`, `aria-valuemin` и `aria-valuemax`. Назовите её через `aria-label` или `aria-labelledby` и задайте `aria-valuetext`, если проценты — неподходящее прочтение. В `@mui/x-charts` 9.19 SVG с этой ролью ещё и помечен `aria-hidden`, и экранный диктор может его пропустить: если значение важно, повторите его текстом рядом.

{{ NgDocActions.demo('GaugeAccessibilityDemo') }}
