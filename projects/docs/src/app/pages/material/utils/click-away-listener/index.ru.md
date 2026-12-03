`mui-click-away-listener` выдаёт `(clickAway)`, когда пользователь нажимает или касается вне своего содержимого.

Документация MUI: <https://mui.com/material-ui/react-click-away-listener/>.

## Базовый пример

{{ NgDocActions.demo('ClickAwayListenerBasicDemo') }}

## По началу нажатия

{{ NgDocActions.demo('ClickAwayListenerLeadingEdgeDemo') }}

## Песочница

{{ NgDocActions.playground('ClickAwayListenerPlayground') }}

## Особенности Angular

- `mouseEvent` и `touchEvent` выбирают слушаемые события (`onMouseDown`, `onTouchStart` — по началу нажатия); `false` отключает событие.
- Содержимое — область, которая считается «внутри»; своего элемента слушатель не добавляет.
- Дочерний портал содержимого (поповер) тоже считается внутри, пока не задан `disableReactTree`.

## Доступность

Слушатель реагирует только на указатель: оставьте способ закрыть блок с клавиатуры (Escape).

## API

`MuiClickAwayListener`. React API: <https://mui.com/material-ui/api/click-away-listener/>.
