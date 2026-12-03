An image list shows pictures in a grid. `mui-image-list` holds `mui-image-list-item`s; an item holds an `<img>` and, optionally, a `mui-image-list-item-bar`.

MUI documentation: <https://mui.com/material-ui/react-image-list/>.

## Standard

{{ NgDocActions.demo('ImageListBasicDemo') }}

## Masonry

{{ NgDocActions.demo('ImageListMasonryDemo') }}

## Quilted

{{ NgDocActions.demo('ImageListQuiltedDemo') }}

## Woven

{{ NgDocActions.demo('ImageListWovenDemo') }}

## Title bar

{{ NgDocActions.demo('ImageListTitleBarDemo') }}

## Angular specifics

- `variant` is `standard`, `masonry`, `quilted` or `woven`.
- `cols` and `gap` shape the list; `rowHeight` fixes the row height.
- An item spans `cols` and `rows` in the quilted variant.
- The list renders its items itself (ADR 0004), so the markup is `ul > li`. Mark the picture with `muiImageListItemImg`: MUI styles only a direct React `img`, and the directive adds the same class. `actionIcon` of the bar is an `<ng-template reactSlot="actionIcon">`.

## Accessibility

Give every `<img>` an `alt`; the list is a `ul`, so screen readers count the items.

## API

`MuiImageList`, `MuiImageListItem`, `MuiImageListItemBar`, `MuiImageListItemImg`. React API: <https://mui.com/material-ui/api/image-list/>.
