`mui-container` центрирует содержимое по горизонтали и ограничивает его ширину.

Документация MUI: <https://mui.com/material-ui/react-container/>.

## Гибкий

{{ NgDocActions.demo('ContainerBasicDemo') }}

## Фиксированный

{{ NgDocActions.demo('ContainerFixedDemo') }}

## Брейкпоинты

`maxWidth` ограничивает ширину брейкпоинтом: `xs`, `sm`, `md`, `lg`, `xl`.

{{ NgDocActions.demo('ContainerBreakpointsDemo') }}

## Песочница

{{ NgDocActions.playground('ContainerPlayground') }}

## Особенности Angular

- `maxWidth` выбирает брейкпоинт, до которого растёт ширина; `false` снимает ограничение.
- `fixed` привязывает ширину к текущему брейкпоинту вместо плавного роста.
- `disableGutters` убирает боковые отступы.

## Доступность

Контейнер — обычный `div`, ориентиров он не добавляет.

## API

`MuiContainer`. React API: <https://mui.com/material-ui/api/container/>.
