Группа кнопок объединяет связанные кнопки в один блок, например режимы отображения страницы или действия над выделенным. Поместите `mui-button` внутрь `mui-button-group`.

Документация MUI: <https://mui.com/material-ui/react-button-group/>.

## Базовая группа

Группа передаёт вложенным кнопкам `variant`, `size`, `color` и `disabled`, поэтому задавайте их один раз — на группе.

{{ NgDocActions.demo('ButtonGroupBasicDemo') }}

## Варианты

`outlined` (по умолчанию), `text` и `contained`.

{{ NgDocActions.demo('ButtonGroupVariantsDemo') }}

## Размеры и цвета

{{ NgDocActions.demo('ButtonGroupSizesColorsDemo') }}

## Вертикальная группа

`orientation="vertical"` располагает кнопки столбцом.

{{ NgDocActions.demo('ButtonGroupVerticalDemo') }}

## Кнопка с выпадающим меню

Для неё нужно меню (`mui-menu`, этап 15); пример появится вместе с ним.

## Без тени

`[disableElevation]="true"` убирает тень у группы `contained`.

{{ NgDocActions.demo('ButtonGroupDisableElevationDemo') }}

## Загрузка

Кнопка в группе может показывать `loading`, как и любая кнопка.

{{ NgDocActions.demo('ButtonGroupLoadingDemo') }}

## Разделённая кнопка

Группа кнопок с меню: основная кнопка выполняет действие, кнопка со стрелкой открывает `mui-menu` рядом с ней.

{{ NgDocActions.demo('ButtonGroupSplitDemo') }}

## Песочница

{{ NgDocActions.playground('ButtonGroupPlayground') }}

## Особенности Angular

- MUI оформляет первую, среднюю и последнюю кнопки группы, пересчитывая своих детей. Каждая `mui-button` рендерится отдельно, поэтому `mui-button-group` сама сообщает вложенным кнопкам их позицию: кнопки, добавленные или убранные через `@if` и `@for`, сохраняют правильные углы.
- У каждой кнопки остаётся свой `(click)`.

## Доступность

У группы `role="group"`. Дайте ей имя через `aria-label` (или `aria-labelledby`), из которого понятно, для чего кнопки.

## API

`MuiButtonGroup`. React API: <https://mui.com/material-ui/api/button-group/>.
