Пагинация переключает страницы длинного списка. `mui-pagination` — обёртка над MUI `Pagination`, ряд кнопок страниц.

MUI документация: <https://mui.com/material-ui/react-pagination/>.

## Базовый пример

`count` — число страниц.

{{ NgDocActions.demo('PaginationBasicDemo') }}

## Управляемая страница

`[(page)]` читает и записывает текущую страницу; отдельного `defaultPage` нет, начните модель с первой страницы.

{{ NgDocActions.demo('PaginationControlledDemo') }}

## Варианты и форма

`variant` — `text` или `outlined`, `shape` — `circular` или `rounded`, `color` — цвет темы.

{{ NgDocActions.demo('PaginationVariantsDemo') }}

## Размеры

{{ NgDocActions.demo('PaginationSizesDemo') }}

## Диапазон страниц

`siblingCount` и `boundaryCount` задают, сколько номеров видно вокруг текущей страницы и по краям; `showFirstButton` и `showLastButton` добавляют кнопки перехода в начало и конец.

{{ NgDocActions.demo('PaginationRangeDemo') }}

## Песочница

{{ NgDocActions.playground('PaginationPlayground') }}

## Особенности Angular

- `page` — это `model`: `[(page)]` или `[page]` с `(pageChange)`.
- `renderItem` — render prop React (получает пропсы элемента); `mui-pagination-item` — отдельный элемент пагинации.

## Доступность

Кнопки получают `aria-label` от `getItemAriaLabel` (тексты по умолчанию английские); для других языков передайте функцию с переводом.

## API

`MuiPagination`, `MuiPaginationItem`. React API: <https://mui.com/material-ui/api/pagination/>.
