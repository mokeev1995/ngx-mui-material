`mui-no-ssr` рисует содержимое только в браузере, после первого рендера; на сервере показывается `fallback`.

Документация MUI: <https://mui.com/material-ui/react-no-ssr/>.

## Базовый пример

{{ NgDocActions.demo('NoSsrBasicDemo') }}

## Отложенный показ и заглушка

{{ NgDocActions.demo('NoSsrFallbackDemo') }}

## Песочница

{{ NgDocActions.playground('NoSsrPlayground') }}

## Особенности Angular

- `fallback` — строка или `<ng-template reactSlot="fallback">`.
- `defer` ждёт первой отрисовки перед показом содержимого.
- Для Angular-содержимого часто лучше `@defer (on viewport)`; `mui-no-ssr` нужен для содержимого на стороне React.

## Доступность

Содержимого нет в серверном HTML: его не увидят поисковые роботы и читатели без скриптов.

## API

`MuiNoSsr`. React API: <https://mui.com/material-ui/api/no-ssr/>.
