Snackbar — короткое сообщение у края экрана, которое исчезает само. `mui-snackbar` показывает `Snackbar` из MUI; `mui-snackbar-content` — полоса сообщения, которую он выводит по умолчанию.

Документация MUI: <https://mui.com/material-ui/react-snackbar/>.

## Простое уведомление

`[open]`, `message` и `autoHideDuration` (миллисекунды). `(closed)` сообщает, почему оно хочет закрыться: `timeout`, `clickaway` или `escapeKeyDown`; поставить `open` в `false` нужно самим. В слоте `action` лежат кнопки.

{{ NgDocActions.demo('SnackbarBasicDemo') }}

## Положение

`anchorOrigin` ставит уведомление в любой угол или по центру верхнего или нижнего края. По умолчанию — внизу слева.

{{ NgDocActions.demo('SnackbarPositionedDemo') }}

## Несколько уведомлений подряд

Один snackbar показывает одно сообщение. Чтобы показать несколько по очереди, держите их в очереди и открывайте следующее, когда предыдущее закончило закрываться: в этот момент срабатывает `onExited` слота `transition` (`[slotProps]="{ transition: { onExited } }"`).

{{ NgDocActions.demo('SnackbarConsecutiveDemo') }}

## С сообщением Alert

Положите `mui-alert` внутрь snackbar — получится цветное сообщение с иконкой.

{{ NgDocActions.demo('SnackbarAlertDemo') }}

## Содержимое snackbar

`mui-snackbar-content` — полоса, которую показывает snackbar; она работает и отдельно, например как статичное сообщение на странице.

{{ NgDocActions.demo('SnackbarContentDemo') }}

## Не вошло

На странице MUI есть ещё свои переходы (`Slide`, `Grow`) и snackbar, который сдвигает плавающую кнопку. Переходы появятся на одном из следующих этапов; обёртка Fab уже есть.

## Анимация

`slots.transition` принимает переход MUI (`Grow`, `Slide`, `Fade`), а `transitionDuration` — его длительность.

{{ NgDocActions.demo('SnackbarTransitionsDemo') }}

## С плавающей кнопкой

Уведомление находится внизу; когда в углу плавающая кнопка, приподнимите его через `sx`.

{{ NgDocActions.demo('SnackbarFabDemo') }}

## Песочница

Чтобы увидеть компонент, включите `open` в свойствах.

{{ NgDocActions.playground('SnackbarPlayground') }}

## Особенности Angular

- `mui-snackbar` не использует портал: он `position: fixed` и находится там, где вы поставили его в шаблоне.
- `(closed)` срабатывает с `clickaway` и при нажатии в любом другом месте страницы. Игнорируйте эту причину, как в первом примере, если сообщение должно висеть, пока не истечёт время.
- Таймер останавливается, пока окно не в фокусе или курсор над уведомлением (`disableWindowBlurListener` отключает первое).

## Доступность

У содержимого по умолчанию `role="alert"`, скринридеры его озвучивают. Не делайте исчезающее уведомление единственным способом завершить действие: дайте то же действие в другом месте.

## API

`MuiSnackbar`, `MuiSnackbarContent`. React API: <https://mui.com/material-ui/api/snackbar/>, <https://mui.com/material-ui/api/snackbar-content/>.
