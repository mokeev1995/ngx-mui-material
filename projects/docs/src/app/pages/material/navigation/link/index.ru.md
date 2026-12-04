Ссылка ведёт на другую страницу или место. `mui-link` — обёртка над MUI `Link`: якорь, оформленный типографикой темы.

MUI документация: <https://mui.com/material-ui/react-link/>.

## Базовый пример

`href` — адрес; `target` и `rel` передаются якорю.

{{ NgDocActions.demo('LinkBasicDemo') }}

## Подчёркивание

`underline` — `always` (по умолчанию), `hover` или `none`.

{{ NgDocActions.demo('LinkUnderlineDemo') }}

## Цвет

`color` принимает цвет темы или путь вроде `text.secondary`.

{{ NgDocActions.demo('LinkColorDemo') }}

## Ссылка-кнопка

`component="button"` выводит `button`, похожую на ссылку, для действий без перехода.

{{ NgDocActions.demo('LinkButtonDemo') }}

## Доступность ссылок

Ссылка в тексте должна отличаться не только цветом: оставьте подчёркивание, а ссылке, открывающей другую страницу, дайте текстовую подсказку.

{{ NgDocActions.demo('LinkAccessibilityDemo') }}

## Песочница

{{ NgDocActions.playground('LinkPlayground') }}

## Особенности Angular

- `mui-link` — обычная обёртка; внутри `mui-breadcrumbs` она становится элементом крошек.
- `href`, `target` и `rel` — входы; остальные атрибуты якоря задаются входами DOM-атрибутов (`id`, `aria-*`).

## Доступность

Для переходов используйте настоящие ссылки (`href`), для действий — кнопки. Текст ссылки должен говорить, куда она ведёт; не полагайтесь только на цвет: в тексте оставляйте подчёркивание.

## API

`MuiLink`. React API: <https://mui.com/material-ui/api/link/>.
