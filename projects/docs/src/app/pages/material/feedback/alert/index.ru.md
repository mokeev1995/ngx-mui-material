Alert сообщает о том, что требует внимания: результат, предупреждение, ошибку. `mui-alert` показывает `Alert` из MUI, `mui-alert-title` — его заголовок.

Документация MUI: <https://mui.com/material-ui/react-alert/>.

## Базовые сообщения

`severity` задаёт цвет и иконку: `error`, `warning`, `info` или `success`.

{{ NgDocActions.demo('AlertBasicDemo') }}

## Описание

Заголовок — `mui-alert-title` перед текстом.

{{ NgDocActions.demo('AlertDescriptionDemo') }}

## Действия

`[closable]="true"` добавляет кнопку закрытия, `(closed)` сообщает о нажатии на неё. Любое другое действие — `<ng-template reactSlot="action">`.

{{ NgDocActions.demo('AlertActionsDemo') }}

## Иконки

Слот `icon` заменяет иконку уровня, `[icon]="false"` убирает её. `iconMapping` меняет иконку уровня во всех сообщениях.

{{ NgDocActions.demo('AlertIconsDemo') }}

## Варианты и цвет

`variant` — `standard`, `outlined` или `filled`; `color` переопределяет цвет уровня.

{{ NgDocActions.demo('AlertVariantsDemo') }}

## Закрытие

На странице MUI удаление анимируется через `Collapse`. Здесь сообщение убирается через `@if`; обёртка для переходов появится на этапе Transitions.

{{ NgDocActions.demo('AlertDismissDemo') }}

## Анимация

Оберните сообщение в `mui-collapse` и управляйте `[in]` сами: сообщение сворачивается, а не исчезает.

{{ NgDocActions.demo('AlertTransitionDemo') }}

## Песочница

{{ NgDocActions.playground('AlertPlayground') }}

## Особенности Angular

- MUI показывает кнопку закрытия, когда задан `onClose`, а `(closed)` всегда является выходом, поэтому кнопка появляется только при `[closable]="true"`.
- `action` и `icon` принимают строку или `<ng-template reactSlot="name">`.
- У сообщения `role="alert"`: скринридеры зачитывают его при появлении. Добавляйте его на страницу, когда текст готов.

## Доступность

Не опирайтесь только на цвет: текст должен говорить, что произошло. Дайте кнопке закрытия имя через `closeText`, если язык интерфейса не английский.

## API

`MuiAlert`, `MuiAlertTitle`. React API: <https://mui.com/material-ui/api/alert/>, <https://mui.com/material-ui/api/alert-title/>.
