Timeline показывает события по порядку вдоль линии. Он входит в lab-пакет MUI, поэтому нужен `@mui/lab`, а импортируется из `ngx-mui-material/lab`. В `mui-timeline` лежат `mui-timeline-item`; в элементе — `mui-timeline-separator` (с `mui-timeline-dot` и `mui-timeline-connector`), `mui-timeline-content` и, при желании, `mui-timeline-opposite-content` по другую сторону линии.

Документация MUI: <https://mui.com/material-ui/react-timeline/>.

## Базовый пример

{{ NgDocActions.demo('TimelineBasicDemo') }}

## Выравнивание влево

`position="left"` ставит содержимое слева от линии; по умолчанию `right`.

{{ NgDocActions.demo('TimelineLeftDemo') }}

## Чередование

`position="alternate"` меняет сторону от элемента к элементу; `alternate-reverse` начинает слева. `position` самого элемента перекрывает значение timeline.

{{ NgDocActions.demo('TimelineAlternateDemo') }}

## Обратное чередование

{{ NgDocActions.demo('TimelineReverseDemo') }}

## Цвета

У точки есть `color`.

{{ NgDocActions.demo('TimelineColorsDemo') }}

## Контурные точки

`variant="outlined"` рисует точку кольцом.

{{ NgDocActions.demo('TimelineOutlinedDemo') }}

## Противоположное содержимое

Положите `mui-timeline-opposite-content` первым в элемент, чтобы показать время или подпись с другой стороны линии.

{{ NgDocActions.demo('TimelineOppositeDemo') }}

## Кастомизация

Точки и соединители принимают `sx`, как любая обёртка.

{{ NgDocActions.demo('TimelineCustomDemo') }}

## Выравнивание

У содержимого и противоположного содержимого есть `align` для выравнивания текста.

{{ NgDocActions.demo('TimelineAlignmentDemo') }}

## Playground

{{ NgDocActions.playground('TimelinePlayground') }}

## Особенности Angular

MUI ищет противоположное содержимое среди React-детей элемента, а список должен быть настоящим `ul > li`. Поэтому `mui-timeline` сам рендерит свои `mui-timeline-item`, а элемент — свои separator, content и opposite content (ADR 0004). Кладите эти части прямо в элемент в нужном порядке; точка и соединитель лежат внутри separator и особой заботы не требуют.

## Доступность

Timeline — это список, поэтому вспомогательные технологии озвучивают число элементов. Время или подпись события пишите текстом в содержимом (или в противоположном содержимом), а не только цветом точки.
