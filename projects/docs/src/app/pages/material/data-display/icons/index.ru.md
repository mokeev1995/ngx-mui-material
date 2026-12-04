Иконки — маленькие картинки для действий и объектов. Material UI использует два вида: SVG-иконки (`SvgIcon`) и иконки из шрифта (`Icon`).

Документация MUI: <https://mui.com/material-ui/icons/>.

## Иконки из шрифта

`mui-icon` показывает иконку из шрифта по имени-лигатуре; здесь — из шрифта Material Icons, который подключает документация. В своём приложении подключите шрифт один раз (ниже).

{{ NgDocActions.demo('IconsFontDemo') }}

## SVG-иконки

Готовые SVG-иконки лежат в `@mui/icons-material` и являются обычными React-компонентами: выводите их через `react-component`.

{{ NgDocActions.demo('IconsSvgDemo') }}

## Цвет

`color` принимает цвет темы; любой другой задаёт `sx`.

{{ NgDocActions.demo('IconsColorDemo') }}

## Размер

`fontSize` — `small`, `medium`, `large` или `inherit`; любой размер задаёт `sx`.

{{ NgDocActions.demo('IconsSizeDemo') }}

## SVG-иконка из контура

`mui-svg-icon` рисует переданный `path`. `titleAccess` называет значимую иконку; `htmlColor` задаёт заливку.

{{ NgDocActions.demo('IconsSvgIconDemo') }}

## Сторонние шрифты значков

Любой шрифт значков работает как иконка: подключите его стили и задайте класс у `mui-icon`, например `<mui-icon baseClassName="fas" class="fa-plus-circle" />` для Font Awesome. `baseClassName` заменяет класс `material-icons` по умолчанию; размер и цвет по-прежнему задают `fontSize` и `color`.

## Создание SVG-иконки

`mui-svg-icon` с `path` рисует одну иконку по данным атрибута `d`; оберните её в свой компонент, чтобы переиспользовать набор. `createSvgIcon` из MUI делает то же для React-кода, а результат можно передать в `<react-component>`.

## Песочница

{{ NgDocActions.playground('IconPlayground') }}

## Особенности Angular

Чтобы использовать шрифт Material Icons, поставьте его (`npm i @fontsource/material-icons`), добавьте `node_modules/@fontsource/material-icons/index.css` в `styles` сборки и задайте классу `.material-icons` шрифт (см. `styles.scss` документации). SVG-иконкам настройка не нужна: `import HomeIcon from '@mui/icons-material/Home'` и `<react-component [component]="HomeIcon" />`. `mui-svg-icon` принимает форму как `path`, потому что содержимое, проецируемое в `<svg>`, не рисуется.

## Доступность

По умолчанию иконки скрыты от вспомогательных технологий. Иконке, которая сама несёт смысл, нужен `titleAccess` (SVG) или `aria-label`; иконка рядом с текстом остаётся скрытой.

## API

`MuiIcon`, `MuiSvgIcon`. React API: <https://mui.com/material-ui/api/icon/>, <https://mui.com/material-ui/api/svg-icon/>.
