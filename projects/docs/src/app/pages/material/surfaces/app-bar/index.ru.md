`mui-app-bar` показывает заголовок и действия страницы. Это обёртки над MUI `AppBar` и `Toolbar`.

MUI документация: <https://mui.com/material-ui/react-app-bar/>.

## Базовая панель

`mui-app-bar` — сама панель; `mui-toolbar` раскладывает содержимое в ряд с нужными отступами и высотой.

{{ NgDocActions.demo('AppBarBasicDemo') }}

## Цвет

`color`: `primary`, `secondary`, `default`, `inherit` или `transparent`.

{{ NgDocActions.demo('AppBarColorsDemo') }}

## Плотная панель

`variant="dense"` у toolbar делает панель ниже.

{{ NgDocActions.demo('AppBarDenseDemo') }}

## Закреплённая панель

`position="fixed"` закрепляет панель в окне; здесь она закреплена в блоке демо с собственным `transform`.

{{ NgDocActions.demo('AppBarFixedDemo') }}

## Скрытие при прокрутке

Панель уезжает при прокрутке вниз и возвращается при прокрутке вверх: слушатель прокрутки управляет `mui-slide`.

{{ NgDocActions.demo('AppBarHideOnScrollDemo') }}

## Наверх

Плавающая кнопка появляется после прокрутки и возвращает наверх; `mui-zoom` анимирует её.

{{ NgDocActions.demo('AppBarBackToTopDemo') }}

## Песочница

{{ NgDocActions.playground('AppBarPlayground') }}

## Особенности Angular

- По умолчанию `position` равен `fixed`: панель прилипает к окну. Внутри демо или секции страницы используйте `static` или `sticky`.
- `mui-toolbar` можно использовать отдельно, например внутри `mui-paper`.

## Доступность

Панель — это `header`; основную навигацию положите в `nav` внутри неё, а кнопкам-иконкам задайте `aria-label`.

## API

`MuiAppBar`, `MuiToolbar`. API React: <https://mui.com/material-ui/api/app-bar/>, <https://mui.com/material-ui/api/toolbar/>.
