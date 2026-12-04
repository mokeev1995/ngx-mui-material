Speed dial — плавающая кнопка действия, которая раскрывает короткий список связанных действий. `mui-speed-dial` — это `SpeedDial` из MUI; его действия — `mui-speed-dial-action`, а значок кнопки — `mui-speed-dial-icon`.

Документация MUI: <https://mui.com/material-ui/react-speed-dial/>.

## Базовый пример

Панель раскрывается при наведении или фокусе. `ariaLabel` обязателен. Подсказка действия — его `title`, значок — `<ng-template #icon>`; кладите панель в позиционированный контейнер (`sx` с `position: absolute`).

{{ NgDocActions.demo('SpeedDialBasicDemo') }}

## Управляемый

`[open]` делает панель управляемой: `(opened)` и `(closed)` сообщают, когда MUI хочет её открыть или закрыть, значение — причина. `direction` — `up`, `down`, `left` или `right`.

{{ NgDocActions.demo('SpeedDialControlledDemo') }}

## Постоянные подсказки

`[slotProps]="{ tooltip: { open: true } }"` у действия оставляет его подсказку видимой, пока меню открыто.

{{ NgDocActions.demo('SpeedDialTooltipOpenDemo') }}

## Свой значок открытого состояния

`mui-speed-dial-icon` принимает `icon` и `openIcon`: первый виден при закрытом меню, второй при открытом.

{{ NgDocActions.demo('SpeedDialOpenIconDemo') }}

## Направление

`direction` — `up`, `down`, `left` или `right`: действия раскрываются в этом направлении от кнопки.

{{ NgDocActions.demo('SpeedDialDirectionDemo') }}

## Песочница

{{ NgDocActions.playground('SpeedDialPlayground') }}

## Особенности Angular

- Действия собирает `mui-speed-dial` (ADR 0004): он задаёт каждому состояние `open`, задержку и положение подсказки. Кладите `mui-speed-dial-action` прямо в панель; `@for` и `@if` работают, `(click)` срабатывает.
- `mui-speed-dial-icon` в панели — её `icon`: MUI передаёт ему состояние открытия, и он превращается в `openIcon`. Без него используйте вход `icon` панели.
- Текст подсказки действия — DOM-атрибут `title` (`MUI_DOM_ATTRIBUTES`), как `title` в MUI; у собираемого действия нет `reactSlot`, поэтому значок передают как `<ng-template #icon>` или входом `icon` строкой.
- В примерах пока нет: SpeedDial с подложкой.

## Доступность

Кнопка панели названа через `ariaLabel`; действия — `role="menuitem"` внутри `role="menu"` с навигацией стрелками. Каждому действию нужен `title`: подсказка — его доступное имя.

## API

`MuiSpeedDial`, `MuiSpeedDialAction`, `MuiSpeedDialIcon`. React API: <https://mui.com/material-ui/api/speed-dial/>.
