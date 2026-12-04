Кнопка запускает действие одним нажатием: отправляет форму, открывает диалог, сохраняет изменения. `mui-button` выводит `Button` из Material UI, `mui-icon-button` — круглую кнопку с одной иконкой, а `mui-button-base` — основу без стилей для собственных кнопок.

Документация MUI: <https://mui.com/material-ui/react-button/>.

## Базовая кнопка

Есть три варианта: `text` (по умолчанию), `contained` и `outlined`.

{{ NgDocActions.demo('ButtonBasicDemo') }}

## Текстовая кнопка

Для второстепенных действий, например в диалогах и карточках. С `href` кнопка становится ссылкой.

{{ NgDocActions.demo('ButtonTextDemo') }}

## Залитая кнопка

Главное действие экрана. `[disableElevation]="true"` убирает тень.

{{ NgDocActions.demo('ButtonContainedDemo') }}

## Контурная кнопка

Средний акцент: действие важное, но не главное.

{{ NgDocActions.demo('ButtonOutlinedDemo') }}

## Обработка нажатий

Output `click` нет: подпишитесь на нативное событие `(click)` у `mui-button`. MUI рендерит кнопку внутри элемента, поэтому DOM-события всплывают к нему как обычно и срабатывают один раз.

{{ NgDocActions.demo('ButtonHandlingClicksDemo') }}

## Цвет

Любой цвет палитры темы: `primary`, `secondary`, `success`, `error`, `info`, `warning` или свой.

{{ NgDocActions.demo('ButtonColorDemo') }}

## Размеры

`small`, `medium` (по умолчанию) и `large`.

{{ NgDocActions.demo('ButtonSizesDemo') }}

## Кнопки с иконкой и текстом

`startIcon` и `endIcon` принимают любой Angular-шаблон: `<ng-template reactSlot="startIcon">…</ng-template>`.

{{ NgDocActions.demo('ButtonIconsDemo') }}

## Кнопка-иконка

У `mui-icon-button` есть только иконка, поэтому задайте ей доступное имя через `aria-label`. Также есть `color`, `size`, `edge` и `loading`.

{{ NgDocActions.demo('ButtonIconButtonDemo') }}

## Загрузка файлов

Выбор файлов открывает скрытый `<input type="file">` рядом с кнопкой: кнопка вызывает `input.click()` по ссылке из шаблона. Она остаётся настоящей `<button>`, доступной с клавиатуры и для скринридеров.

{{ NgDocActions.demo('ButtonFileUploadDemo') }}

## Состояние загрузки

`[loading]="true"` блокирует кнопку и показывает индикатор. `loadingPosition` ставит его в начало (`start`) или в конец (`end`) вместо иконки, `loadingIndicator` заменяет индикатор.

{{ NgDocActions.demo('ButtonLoadingDemo') }}

## Кастомизация

Одну кнопку стилизуйте через `sx`, все кнопки — через тему (см. гайд по темам). `class` на `mui-button` не попадает на кнопку: хост-элемент только оборачивает её (`display: contents`), используйте `className`.

{{ NgDocActions.demo('ButtonCustomizationDemo') }}

## Сложная кнопка

`mui-button-base` — кнопка без стилей Material: фокус, ripple и клавиатура, больше ничего. На ней удобно строить свои кнопки.

{{ NgDocActions.demo('ButtonComplexDemo') }}

## Ссылки роутера

Навигация через Angular Router появится вместе с директивой `muiRouterLink` (этап 18). Пока для обычных ссылок используйте `href`.

## Песочница

{{ NgDocActions.playground('ButtonPlayground') }}

{{ NgDocActions.playground('IconButtonPlayground') }}

## Сторонняя библиотека маршрутизации

Кнопка, которая переходит по адресу, использует маршрутизатор Angular, а не React: добавьте `muiRouterLink`, и кнопка станет ссылкой с клиентской навигацией. См. [Router links](/integration/router-links).

## Особенности Angular

- Каждый prop MUI — input с тем же именем и типом: `[variant]`, `[color]`, `[sx]`, `[slotProps]`… Булевы props задаются как свойства: `[disabled]="true"`.
- `id`, `aria-*`, `title`, `tabindex`, `role` и `data-testid` на `mui-button` переносятся на отрисованный `<button>`. Задавайте их атрибутом или input-ом (`aria-label="Сохранить"`, `[aria-label]="label"`), но не через `[attr.aria-label]`.
- Любой другой prop без input, например `form` или `name`, передаётся через `[muiProps]="{ … }"`.

## Доступность

У кнопки должно быть имя: её текст или `aria-label`, если в ней только иконка. Кнопки с `href` — для навигации, с `(click)` — для действий.

## API

`MuiButton`, `MuiIconButton`, `MuiButtonBase`. React API: <https://mui.com/material-ui/api/button/>.
