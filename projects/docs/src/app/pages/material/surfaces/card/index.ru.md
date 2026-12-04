`mui-card` объединяет содержимое и действия об одном предмете. Это обёртка над MUI `Card` (разновидностью `Paper`).

MUI документация: <https://mui.com/material-ui/react-card/>.

## Базовая карточка

`mui-card` с `mui-card-content` и `mui-card-actions`.

{{ NgDocActions.demo('CardBasicDemo') }}

## Карточка с рамкой

`variant="outlined"` рисует рамку вместо тени.

{{ NgDocActions.demo('CardOutlinedDemo') }}

## Медиа

`mui-card-media` показывает изображение через `image` или любой элемент через `component`.

{{ NgDocActions.demo('CardMediaDemo') }}

## Заголовок

`mui-card-header` принимает `title`, `subheader` и, как `<ng-template reactSlot>`, `avatar` и `action`.

{{ NgDocActions.demo('CardHeaderDemo') }}

## Область действия

`mui-card-action-area` делает содержимое одной кнопкой; `(click)` работает на ней.

{{ NgDocActions.demo('CardActionAreaDemo') }}

## Карточка с управлением

Карточка в виде плеера: колонка с текстом, обложка сбоку и кнопки управления из `mui-icon-button`.

{{ NgDocActions.demo('CardUiControlsDemo') }}

## Раскрывающаяся карточка

Карточка, в действиях которой раскрывается `mui-collapse` с дополнительным содержимым.

{{ NgDocActions.demo('CardComplexInteractionDemo') }}

## Песочница

{{ NgDocActions.playground('CardPlayground') }}

## Особенности Angular

- Части ничего не нужно связывать: это обычные обёртки внутри карточки.
- `avatar`, `action`, `title` и `subheader` заголовка принимают строку или `<ng-template reactSlot="name">`.

## Доступность

Изображению в `mui-card-media` задайте `title` или используйте `<img alt>`. Кликабельной карточке нужен текст, который говорит, куда она ведёт.

## API

`MuiCard`, `MuiCardHeader`, `MuiCardMedia`, `MuiCardContent`, `MuiCardActions`, `MuiCardActionArea`. API React: <https://mui.com/material-ui/api/card/>.
