Чип — компактный элемент, который обозначает тег, фильтр, контакт или действие.

Документация MUI: <https://mui.com/material-ui/react-chip/>.

## Простой чип

`filled` (по умолчанию) и `outlined`. Текст — вход `label`.

{{ NgDocActions.demo('ChipBasicDemo') }}

## Действия чипа

Чип нажимается (`[clickable]="true"`, обработчик — `(click)`) и удаляется (`[deletable]="true"`, выдаёт `(delete)`).

{{ NgDocActions.demo('ChipActionsDemo') }}

## Своя иконка удаления

`deleteIcon` принимает шаблон.

{{ NgDocActions.demo('ChipCustomDeleteIconDemo') }}

## Чип-ссылка

`component="a"` с `href` делает чип ссылкой.

{{ NgDocActions.demo('ChipLinkDemo') }}

## Украшения

`avatar` и `icon` принимают шаблоны и показываются перед подписью.

{{ NgDocActions.demo('ChipAdornmentsDemo') }}

## Размеры и цвета

`size` — `small` или `medium`; `color` — цвет темы.

{{ NgDocActions.demo('ChipSizesColorsDemo') }}

## Массив чипов

Список чипов рисуется через `@for`, а удаление — в `(delete)`.

{{ NgDocActions.demo('ChipArrayDemo') }}

## Чип в несколько строк

По умолчанию подпись в одну строку. Длинную подпись можно перенести: `height: 'auto'` у чипа и `whiteSpace: 'normal'` у `.MuiChip-label` через `sx`.

{{ NgDocActions.demo('ChipMultilineDemo') }}

## Оформление

Цвета, рамки и начертание задают через `sx`; для частей используйте классы MUI (`.MuiChip-label`, `.MuiChip-deleteIcon`).

{{ NgDocActions.demo('ChipCustomizationDemo') }}

## Песочница

{{ NgDocActions.playground('ChipPlayground') }}

## Особенности Angular

MUI показывает иконку удаления, когда у чипа есть `onDelete`. Выход обёртки подключён всегда, поэтому иконка появляется только с `[deletable]="true"`. Шаблоны `avatar` и `icon` ставятся как есть: собственный класс отступов MUI к ним не применяется, поэтому оформите их сами (пример — в демо с аватаром). `label` — строка или `<ng-template reactSlot="label">`.

## Доступность

Нажимаемый чип — это кнопка; удаляемый можно убрать клавишами Backspace или Delete. У чипа только с иконкой задайте `aria-label`.

## API

`MuiChip`. React API: <https://mui.com/material-ui/api/chip/>.
