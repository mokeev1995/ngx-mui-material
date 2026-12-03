`mui-box` — это `Box` из MUI: `div`, стили которого задаются через `sx`. Подходит для отступов, цветов и разового раскладывания.

Документация MUI: <https://mui.com/material-ui/react-box/>.

## Проп `sx`

{{ NgDocActions.demo('BoxBasicDemo') }}

## Другой элемент

{{ NgDocActions.demo('BoxComponentDemo') }}

## Песочница

{{ NgDocActions.playground('BoxPlayground') }}

## Особенности Angular

- `sx` понимает сокращения темы (`p`, `bgcolor`, `borderRadius`).
- `component` меняет отрисовываемый элемент.
- Содержимое проецируется внутрь блока. `component` — строка с именем тега.

## Доступность

У блока нет семантики: выберите `component` под содержимое.

## API

`MuiBox`. React API: <https://mui.com/material-ui/api/box/>.
