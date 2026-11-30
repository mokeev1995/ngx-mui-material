`mui-paper` — поверхность, на которой стоит большинство других компонентов. Это обёртка над MUI `Paper`.

MUI документация: <https://mui.com/material-ui/react-paper/>.

## Базовая поверхность

`mui-paper` — поверхность с тенью. `variant="outlined"` меняет тень на рамку, `square` убирает скругления.

{{ NgDocActions.demo('PaperBasicDemo') }}

## Высота

`elevation` (0–24) задаёт глубину тени. В тёмной теме большая высота ещё и осветляет фон.

{{ NgDocActions.demo('PaperElevationDemo') }}

## Песочница

{{ NgDocActions.playground('PaperPlayground') }}

## Особенности Angular

Ничего сверх пропсов MUI: все они — входы, содержимое проецируется.

## Доступность

У paper нет роли; добавьте её (`role`, `aria-label`), если это ориентир страницы.

## API

`MuiPaper`. API React: <https://mui.com/material-ui/api/paper/>.
