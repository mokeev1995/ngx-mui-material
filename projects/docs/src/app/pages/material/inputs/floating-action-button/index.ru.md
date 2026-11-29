Плавающая кнопка действия (FAB) — главное действие экрана в виде круглой кнопки поверх содержимого: «написать», «добавить», «маршрут».

Документация MUI: <https://mui.com/material-ui/react-floating-action-button/>.

## Базовая FAB

Круглая FAB содержит иконку и требует `aria-label`; `variant="extended"` добавляет текст.

{{ NgDocActions.demo('FloatingActionButtonBasicDemo') }}

## Размер

`small`, `medium` и `large` (по умолчанию), для обоих вариантов.

{{ NgDocActions.demo('FloatingActionButtonSizeDemo') }}

## Анимация

Показ и скрытие FAB через переход `Zoom` появятся вместе с переходами (этап 17).

## Песочница

{{ NgDocActions.playground('FabPlayground') }}

## Особенности Angular

Подписывайтесь на `(click)` у `mui-fab`. С `href` FAB становится ссылкой.

## Доступность

Одна FAB на экран — для самого частого действия. FAB с одной иконкой нужен `aria-label`.

## API

`MuiFab`. React API: <https://mui.com/material-ui/api/fab/>.
