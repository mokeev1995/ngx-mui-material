Material Icons — набор иконок Google из тысяч форм. Они поставляются как SVG-компоненты в `@mui/icons-material` или как шрифт.

Документация MUI: <https://mui.com/material-ui/material-icons/>.

## Поиск

Введите название, чтобы отфильтровать. В демо — подборка; полный каталог Material Icons: <https://mui.com/material-ui/material-icons/> (поиск по названию, пять стилей).

{{ NgDocActions.demo('MaterialIconsSearchDemo') }}

## Как использовать иконку

Импортируйте иконку по её пути (`@mui/icons-material/Home`, а не из общего файла, чтобы бандл остался небольшим) и выводите через `react-component`. Варианты формы — то же имя с суффиксом: `HomeOutlined`, `HomeRounded`, `HomeSharp`, `HomeTwoTone`.

## Особенности Angular

Иконки из `@mui/icons-material` — React-компоненты, поэтому идут через `react-component` (`ReactComponentHost` из `ngx-react-interop`). Иконки в обёртках, которые принимают ReactNode (`startIcon` кнопки, `icon` чипа), кладутся в `<ng-template reactSlot="…">`.

## Доступность

См. страницу Icons: декоративные иконки остаются скрытыми, значимым нужна текстовая альтернатива.

## API

Это не страница обёртки: она показывает набор иконок, который используют `MuiIcon` и `MuiSvgIcon`.
