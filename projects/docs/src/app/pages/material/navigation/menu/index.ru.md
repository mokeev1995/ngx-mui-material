Меню — короткий список действий, который открывается поверх страницы рядом с элементом, вызвавшим его. `mui-menu` — это `Menu` из MUI (`Popover` со `MenuList` внутри); `mui-menu-list` — просто список, для меню, которое вы размещаете сами.

Документация MUI: <https://mui.com/material-ui/react-menu/>.

## Базовое меню

Меню открыто, пока `[open]` истинно, и стоит рядом с `[anchorEl]`. О закрытии сообщает `(closed)`; значение события — причина (`backdropClick`, `escapeKeyDown`, `tabKeyDown`).

{{ NgDocActions.demo('MenuBasicDemo') }}

## Список меню

`mui-menu-list` — только список: положите его в `mui-paper`, чтобы получить меню, которое всегда на виду. В пунктах можно использовать `mui-list-item-icon` и `mui-list-item-text`.

{{ NgDocActions.demo('MenuListDemo') }}

## Выбранный пункт

При `variant="selectedMenu"` меню при открытии ставит фокус на пункт с `[selected]`.

{{ NgDocActions.demo('MenuSelectedDemo') }}

## Максимальная высота

Высоту ограничивают через слот бумаги; список прокручивается внутри.

{{ NgDocActions.demo('MenuMaxHeightDemo') }}

## Меню рядом с кнопкой

`anchorOrigin` — точка кнопки, от которой открывается меню, `transformOrigin` — точка меню, которая встаёт туда.

{{ NgDocActions.demo('MenuPositionedDemo') }}

## Плотное меню

`dense` у пунктов делает их ниже.

{{ NgDocActions.demo('MenuDenseDemo') }}

## Смена перехода

`transitionDuration` задаёт, сколько меню открывается и закрывается, в миллисекундах.

{{ NgDocActions.demo('MenuTransitionDemo') }}

## Контекстное меню

С `anchorReference="anchorPosition"` меню открывается по координатам, здесь — у указателя.

{{ NgDocActions.demo('MenuContextMenuDemo') }}

## Меню аккаунта

Кнопка-аватар открывает меню с разделителем между группами пунктов.

{{ NgDocActions.demo('MenuAccountDemo') }}

## Оформление

Подложку и пункты оформляют через `slotProps.paper` и `sx`.

{{ NgDocActions.demo('MenuCustomizationDemo') }}

## Песочница

{{ NgDocActions.playground('MenuPlayground') }}

## Особенности Angular

- `mui-menu-item`, `mui-divider` и `mui-list-subheader` внутри меню собирает само меню (ADR 0004): работают `@for` и `@if`, а `(click)` на пункте срабатывает. Всё остальное, положенное прямо в меню, не отображается. Тот же `mui-menu-item` служит опцией `mui-select`.
- `anchorEl` принимает элемент (или функцию, которая его возвращает). Клик по `mui-button` приходит от настоящей кнопки внутри, поэтому берите `event.target.closest('button')`, как в примерах: у хоста обёртки нет собственного бокса.
- Меню рисуется в портале на `document.body`, как в MUI; `disablePortal` оставляет его на месте.

## Доступность

MUI даёт списку `role="menu"`, а пунктам `role="menuitem"`, навигацию стрелками и возврат фокуса на триггер. Добавьте триггеру `aria-haspopup="true"`.

## API

`MuiMenu`, `MuiMenuList` (пункты: `MuiMenuItem`). React API: <https://mui.com/material-ui/api/menu/>.
