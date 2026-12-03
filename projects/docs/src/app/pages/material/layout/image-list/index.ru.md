Список изображений показывает картинки сеткой. `mui-image-list` содержит `mui-image-list-item`; элемент содержит `<img>` и, при желании, `mui-image-list-item-bar`.

Документация MUI: <https://mui.com/material-ui/react-image-list/>.

## Стандартный

{{ NgDocActions.demo('ImageListBasicDemo') }}

## Masonry

{{ NgDocActions.demo('ImageListMasonryDemo') }}

## Quilted

{{ NgDocActions.demo('ImageListQuiltedDemo') }}

## Woven

{{ NgDocActions.demo('ImageListWovenDemo') }}

## Подпись

{{ NgDocActions.demo('ImageListTitleBarDemo') }}

## Особенности Angular

- `variant` — `standard`, `masonry`, `quilted` или `woven`.
- `cols` и `gap` задают сетку; `rowHeight` фиксирует высоту строки.
- В варианте quilted элемент занимает `cols` и `rows`.
- Список сам отрисовывает свои элементы (ADR 0004), поэтому разметка — `ul > li`. Пометьте картинку директивой `muiImageListItemImg`: MUI оформляет только прямой React-`img`, директива добавляет тот же класс. `actionIcon` подписи — `<ng-template reactSlot="actionIcon">`.

## Доступность

У каждого `<img>` должен быть `alt`; список — это `ul`, поэтому программы чтения с экрана считают элементы.

## API

`MuiImageList`, `MuiImageListItem`, `MuiImageListItemBar`, `MuiImageListItemImg`. React API: <https://mui.com/material-ui/api/image-list/>.
