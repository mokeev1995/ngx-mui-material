`mui-portal` рисует содержимое в другом узле DOM (по умолчанию в `body`), а не на месте.

Документация MUI: <https://mui.com/material-ui/react-portal/>.

## Базовый пример

{{ NgDocActions.demo('PortalBasicDemo') }}

## Особенности Angular

- `container` — элемент (или функция, возвращающая его); `disablePortal` оставляет содержимое на месте.
- События и внедрение зависимостей в Angular по-прежнему идут по дереву Angular, а не по месту в DOM.

## Доступность

Перенос содержимого в DOM меняет порядок чтения: держите связанные элементы рядом.

## API

`MuiPortal`. React API: <https://mui.com/material-ui/api/portal/>.
