`mui-popover` — поверхность, привязанная к элементу или к позиции; закрывается щелчком снаружи или клавишей Escape.

Документация MUI: <https://mui.com/material-ui/react-popover/>.

## Базовый пример

{{ NgDocActions.demo('PopoverBasicDemo') }}

## Точки привязки

{{ NgDocActions.demo('PopoverAnchorPlaygroundDemo') }}

## Показ при наведении

{{ NgDocActions.demo('PopoverHoverDemo') }}

## Особенности Angular

- `anchorEl` принимает элемент. Для обёртки берите его из шаблонной ссылки: `<mui-button #anchor>` и `[anchorEl]="anchor.react.ref()"`.
- `anchorOrigin` — точка привязки, `transformOrigin` — точка поповера, которая с ней совпадает.
- `anchorReference="anchorPosition"` привязывает к координатам.
- Закрывайте в обработчике `(closed)`.

## Доступность

Поповер — модальная поверхность: фокус уходит в него и возвращается при закрытии. Если это не простая подсказка, дайте ему доступное имя.

## API

`MuiPopover`. React API: <https://mui.com/material-ui/api/popover/>.
