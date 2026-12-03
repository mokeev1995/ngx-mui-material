Радиальные оси размещают значения по окружности (ось вращения) и вдоль радиуса (ось радиуса). Community-пакет даёт оси и их сетку; радиальные столбцы и линии, которые ими пользуются, — Premium (`@mui/x-charts-premium`).

Документация MUI: <https://mui.com/x/react-charts/radial-axes/>.

## Радиальные оси

`mui-charts-radial-data-provider` хранит данные и принимает `rotationAxis` и `radiusAxis`. Внутри `mui-charts-surface` кладутся `mui-charts-rotation-axis`, `mui-charts-radius-axis` и `mui-charts-radial-grid` (`rotation` рисует лучи, `radius` — окружности). Поверхность собирает их и рисует в своём SVG, как части [составного графика](/x/charts/charts-composition).

{{ NgDocActions.demo('RadialBasicDemo') }}

## Особенности Angular

Осям нужна поверхность: вне `mui-charts-surface` они бросают понятную ошибку.
