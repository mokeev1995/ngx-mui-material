`mui-popper` позиционирует содержимое рядом с опорным элементом через Popper.js. В отличие от поповера у него нет затемнения и ловушки фокуса.

Документация MUI: <https://mui.com/material-ui/react-popper/>.

## Базовый пример

{{ NgDocActions.demo('PopperBasicDemo') }}

## Позиционирование

{{ NgDocActions.demo('PopperPlacementDemo') }}

## Переходы

{{ NgDocActions.demo('PopperTransitionDemo') }}

## Виртуальный элемент

`anchorEl` принимает любой объект с `getBoundingClientRect()`, например текущее выделение текста.

{{ NgDocActions.demo('PopperVirtualElementDemo') }}

## Особенности Angular

- `anchorEl` работает как в `mui-popover`; `placement` выбирает сторону.
- Проп `transition` недоступен: ему нужна функция как дочерний элемент. Положите внутрь `mui-fade` или `mui-grow` и оставьте поппер смонтированным (`keepMounted`), чтобы переход выхода успел завершиться.
- Содержимое рисуется в портале в `body`.

## Доступность

Поппер не добавляет семантики: задайте содержимому роль и свяжите с опорным элементом через `aria-describedby`, если оно его описывает.

## API

`MuiPopper`. React API: <https://mui.com/material-ui/api/popper/>.
