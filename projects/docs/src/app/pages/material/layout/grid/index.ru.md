`mui-grid` — актуальный `Grid` из MUI (бывший Grid v2): 12-колоночная раскладка на CSS-переменных. Сетка с `container` содержит элементы, которые тоже `mui-grid`.

Документация MUI: <https://mui.com/material-ui/react-grid/>.

## Базовая сетка

{{ NgDocActions.demo('GridBasicDemo') }}

## Адаптивные размеры

{{ NgDocActions.demo('GridBreakpointsDemo') }}

## Отступы

{{ NgDocActions.demo('GridSpacingDemo') }}

## Автоматическая ширина

{{ NgDocActions.demo('GridAutoDemo') }}

## Вложенные сетки

`mui-grid` внутри другого начинает собственную сетку: внутренний контейнер делит ширину родительской ячейки.

{{ NgDocActions.demo('GridNestedDemo') }}

## Отступ

`offset` сдвигает ячейку вправо на заданное число колонок; `'auto'` занимает всё свободное место перед ней.

{{ NgDocActions.demo('GridOffsetDemo') }}

## Колонки

`columns` у контейнера меняет число колонок в строке (по умолчанию 12); `size` считается уже в этих колонках.

{{ NgDocActions.demo('GridColumnsDemo') }}

## Песочница

{{ NgDocActions.playground('GridPlayground') }}

## Особенности Angular

- `size` — число колонок, `'grow'`, `'auto'` или объект по брейкпоинтам.
- `spacing`, `rowSpacing` и `columnSpacing` принимают числа или объекты по брейкпоинтам.
- `offset` и `columns` меняют раскладку дальше.
- Булевы значения привязываются как свойства: `[container]="true"`. Объекты — через биндинг: `[size]="{ xs: 12, md: 6 }"`.

## Доступность

Порядок в DOM должен совпадать с порядком чтения: сетка меняет только внешний вид.

## API

`MuiGrid`. React API: <https://mui.com/material-ui/api/grid/>.
