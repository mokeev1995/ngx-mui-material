`mui-modal` — основа диалогов, меню и панелей: портал, затемнение, ловушка фокуса и блокировка прокрутки. Содержимое кладите в собственный элемент.

Документация MUI: <https://mui.com/material-ui/react-modal/>.

## Базовый пример

{{ NgDocActions.demo('ModalBasicDemo') }}

## Вложенные окна

{{ NgDocActions.demo('ModalNestedDemo') }}

## Всегда в DOM

`keepMounted` оставляет содержимое в DOM, пока окно закрыто.

{{ NgDocActions.demo('ModalKeepMountedDemo') }}

## Особенности Angular

- Задайте `[open]` и обработайте `(closed)`: он несёт причину (`backdropClick` или `escapeKeyDown`).
- Обёртка проецируемого содержимого здесь блочная, поэтому модальное окно может взять на неё фокус.
- Готовые поверхности — `mui-dialog`, `mui-menu`, `mui-drawer`.

## Доступность

Подпишите окно через `aria-labelledby` и `aria-describedby`. Фокус уходит в окно и возвращается при закрытии.

## API

`MuiModal`. React API: <https://mui.com/material-ui/api/modal/>.
