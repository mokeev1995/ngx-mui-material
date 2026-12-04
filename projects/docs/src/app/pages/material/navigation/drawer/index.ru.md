Панель (drawer) выезжает от края экрана, чаще всего с навигацией. `mui-drawer` — обёртка над MUI `Drawer`; `mui-swipeable-drawer` добавляет жесты.

MUI документация: <https://mui.com/material-ui/react-drawer/>.

## Временная панель

`variant` по умолчанию. Она модальная: показывайте её через `[open]`, скрывайте по `(closed)`, который срабатывает при клике по фону или Escape и несёт причину.

{{ NgDocActions.demo('DrawerBasicDemo') }}

## Край экрана

`anchor` — `left`, `right`, `top` или `bottom`.

{{ NgDocActions.demo('DrawerAnchorDemo') }}

## Постоянная панель

`variant="permanent"` всегда видна и участвует в раскладке страницы.

{{ NgDocActions.demo('DrawerPermanentDemo') }}

## Выдвижная панель

`mui-swipeable-drawer` открывается и закрывается свайпом, выдаёт `(opened)` и `(closed)`. Для свайпа нужен сенсорный экран: демо показывает подключение.

{{ NgDocActions.demo('DrawerSwipeableDemo') }}

## Постоянно открываемая панель

`variant="persistent"` оставляет панель в раскладке без затемнения; открываете, закрываете и сдвигаете содержимое вы.

{{ NgDocActions.demo('DrawerPersistentDemo') }}

## Узкая панель

Постоянная панель, ширину которой вы переключаете между узкой и широкой через `sx`.

{{ NgDocActions.demo('DrawerMiniVariantDemo') }}

## Под панелью приложения

Постоянная панель, бумага которой начинается под панелью приложения: панель занимает всю ширину, а меню лежит под ней.

{{ NgDocActions.demo('DrawerClippedDemo') }}

## Песочница

{{ NgDocActions.playground('DrawerPlayground') }}

## Особенности Angular

- Панель выводится порталом в body (кроме `variant="permanent"` и `persistent`), поэтому стили окружающего компонента на её содержимое не действуют.
- `[open]` — вход, `(closed)` — выход, как у `mui-dialog`; состояние держите в сигнале.
- Жесты `mui-swipeable-drawer` проверяются только в настоящем браузере: в jsdom нет раскладки для касаний.

## Доступность

Временная панель удерживает фокус и возвращает его открывшему элементу при закрытии. Кнопке открытия дайте текст или `aria-label`.

## API

`MuiDrawer`, `MuiSwipeableDrawer`. React API: <https://mui.com/material-ui/api/drawer/>.
