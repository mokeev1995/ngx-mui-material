Диалог прерывает пользователя, чтобы спросить решение или несколько значений. `mui-dialog` показывает `Dialog` из MUI в портале на `body`; его части — `mui-dialog-title`, `mui-dialog-content` (с `mui-dialog-content-text`) и `mui-dialog-actions`.

Документация MUI: <https://mui.com/material-ui/react-dialog/>.

## Устройство

Части диалога без самого диалога, чтобы их было видно на странице: заголовок, содержимое (с абзацем текста) и действия.

{{ NgDocActions.demo('DialogAnatomyDemo') }}

## Предупреждения

`[open]` показывает диалог; `(closed)` срабатывает на Escape или нажатие вне диалога и передаёт причину (`escapeKeyDown` или `backdropClick`). Чтобы закрыть, поставьте `open` в `false`.

{{ NgDocActions.demo('DialogBasicDemo') }}

## Диалоги с формой

Содержимое — обычный Angular: реактивная форма с `mui-text-field` внутри диалога работает как везде, потому что шаблон рендерит Angular и лишь переносит его в портал.

{{ NgDocActions.demo('DialogFormDemo') }}

## Размеры

`maxWidth` задаёт наибольшую ширину, `fullWidth` растягивает диалог до неё.

{{ NgDocActions.demo('DialogSizesDemo') }}

## Во весь экран

`[fullScreen]="true"`.

{{ NgDocActions.demo('DialogFullscreenDemo') }}

## Адаптивный полноэкранный режим

`muiMediaQuery` — аналог `useMediaQuery` из MUI: сигнал, который следует за точками перелома темы.

{{ NgDocActions.demo('DialogResponsiveDemo') }}

## Длинное содержимое

`scroll="paper"` прокручивает содержимое внутри диалога, `scroll="body"` — весь слой страницы. `dividers` у `mui-dialog-content` рисует линии вокруг прокручиваемой области.

{{ NgDocActions.demo('DialogScrollDemo') }}

## Не вошло

На странице MUI есть ещё перетаскиваемый диалог (`react-draggable`): здесь он не повторён, это композиция тех же частей с внешней библиотекой.

## Анимация появления

Стандартное затухание заменяют переходом MUI через `slots.transition`; его параметры — в `slotProps.transition`.

{{ NgDocActions.demo('DialogTransitionsDemo') }}

## Оформление

Подложку диалога оформляют через `slotProps.paper`.

{{ NgDocActions.demo('DialogCustomizationDemo') }}

## Диалог выбора

`mui-list` из `mui-list-item-button` в `mui-dialog-content` — диалог с выбором.

{{ NgDocActions.demo('DialogChoicesDemo') }}

## Песочница

Чтобы увидеть компонент, включите `open` в свойствах.

{{ NgDocActions.playground('DialogPlayground') }}

## Особенности Angular

- Диалог рендерится в портале на `document.body`, вне хост-элемента обёртки. Обёртки внутри него видят тему приложения и те же сервисы Angular.
- Выставлять `open` — ваша задача: `(closed)` лишь сообщает, что пользователь просит закрыть.
- Части — отдельные обёртки (`mui-dialog-title`, …), их можно ставить в любом порядке.
- При открытии фокус переходит в диалог, при закрытии возвращается на прежний элемент.

## Доступность

MUI даёт диалогу `role="dialog"` и `aria-modal`. Подпишите его через `aria-labelledby` с id заголовка (для `mui-dialog-title` задайте `id`) и опишите через `aria-describedby`.

## API

`MuiDialog`, `MuiDialogTitle`, `MuiDialogContent`, `MuiDialogContentText`, `MuiDialogActions`. React API: <https://mui.com/material-ui/api/dialog/>.
