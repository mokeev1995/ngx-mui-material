Аватар — картинка, буква или иконка, которая представляет человека или объект. `mui-avatar` рисует `Avatar` из MUI, `mui-avatar-group` — `AvatarGroup`.

Документация MUI: <https://mui.com/material-ui/react-avatar/>.

## Аватары-картинки

Задайте `src` и `alt`: MUI нарисует картинку в круглом аватаре.

{{ NgDocActions.demo('AvatarBasicDemo') }}

## Аватары-буквы

Без картинки показывается содержимое: инициалы или буква. Цвета задаёт `sx`.

{{ NgDocActions.demo('AvatarLettersDemo') }}

## Размеры

Входа для размера нет: задайте `width` и `height` в `sx`.

{{ NgDocActions.demo('AvatarSizesDemo') }}

## Аватары-иконки

Иконка — такое же содержимое, как любое другое.

{{ NgDocActions.demo('AvatarIconsDemo') }}

## Варианты

`circular` (по умолчанию), `rounded` и `square`.

{{ NgDocActions.demo('AvatarVariantsDemo') }}

## Запасные варианты

Если картинка не загрузилась, MUI покажет содержимое аватара. Без содержимого срабатывают запасные варианты MUI: первая буква `alt` или иконка человека. Обёртка смотрит на содержимое после каждого рендера, поэтому аватар переключается между запасным вариантом и содержимым, когда вы добавляете или убираете его (`@if`, текстовая привязка, ставшая пустой).

{{ NgDocActions.demo('AvatarFallbacksDemo') }}

## Группа

`mui-avatar-group` складывает дочерние `mui-avatar` стопкой. `max` ограничивает число показанных, `total` — настоящее число, если перечислены не все, `spacing` — перекрытие.

{{ NgDocActions.demo('AvatarGroupedDemo') }}

## С бейджем

`mui-badge` вокруг аватара отмечает статус.

{{ NgDocActions.demo('AvatarBadgeDemo') }}

## Песочница

{{ NgDocActions.playground('AvatarPlayground') }}

## Особенности Angular

Аватары внутри `mui-avatar-group` рисует сама группа (собираемые дети, ADR 0004): своего элемента в DOM у них нет, поэтому `(click)` на них не срабатывает. Кликабельное содержимое кладите внутрь аватара.

## Доступность

У картинок-аватаров задавайте осмысленный `alt`; у чисто декоративного аватара рядом с именем можно оставить `alt=""`.

## API

`MuiAvatar`, `MuiAvatarGroup`. React API: <https://mui.com/material-ui/api/avatar/>, <https://mui.com/material-ui/api/avatar-group/>.
