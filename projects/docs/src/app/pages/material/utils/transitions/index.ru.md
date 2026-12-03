`mui-collapse`, `mui-fade`, `mui-grow`, `mui-slide` и `mui-zoom` анимируют появление и скрытие содержимого по `in`.

Документация MUI: <https://mui.com/material-ui/transitions/>.

## Collapse

{{ NgDocActions.demo('TransitionsCollapseDemo') }}

## Collapse по ширине

{{ NgDocActions.demo('TransitionsCollapseHorizontalDemo') }}

## Fade

{{ NgDocActions.demo('TransitionsFadeDemo') }}

## Grow

{{ NgDocActions.demo('TransitionsGrowDemo') }}

## Slide

{{ NgDocActions.demo('TransitionsSlideDemo') }}

## Zoom

{{ NgDocActions.demo('TransitionsZoomDemo') }}

## Песочница

{{ NgDocActions.playground('TransitionsPlayground') }}

## Особенности Angular

- `in` — состояние; `appear` (включён по умолчанию) анимирует первый показ; `unmountOnExit` убирает содержимое после выхода.
- `timeout` и `easing` настраивают анимацию; выходы `entered`, `exited`, `enterStart`, `exitStart`, `entering` и `exiting` сообщают о фазах.
- Кроме `mui-collapse` со своим элементом, переходы стилизуют блочный `<span>` вокруг проецируемого содержимого.
- `mui-slide` принимает `direction` и необязательный `container`.

## Доступность

Анимации учитывают `prefers-reduced-motion` лишь там, где это делает MUI; важную информацию не прячьте за переходами.

## API

`MuiCollapse, MuiFade, MuiGrow, MuiSlide, MuiZoom`.
