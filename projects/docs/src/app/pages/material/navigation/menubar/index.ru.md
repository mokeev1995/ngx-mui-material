Строка меню — ряд меню в верхней части настольного приложения: Файл, Правка, Вид. В Material UI нет собственного компонента строки меню: [его страница](https://mui.com/material-ui/react-menubar/) показывает, как оформить `Menubar` из Base UI темой Material UI. `ngx-mui-material/menubar` делает то же и даёт для этого Angular-компоненты.

Документация MUI: <https://mui.com/material-ui/react-menubar/>.

## Базовая строка меню

`mui-menubar` содержит элементы `mui-menubar-menu`; у каждого есть `label` (его кнопка) и пункты всплывающего меню. `mui-menubar-submenu` открывает вложенное меню, `mui-menubar-separator` рисует линию, `[disabled]` отключает меню. Стрелки переходят между меню; при открытом меню они открывают соседнее.

{{ NgDocActions.demo('MenubarBasicDemo') }}

## Подсказки о сочетаниях клавиш

`hint` у пункта показывает сочетание в его конце. Это только текст: клавиши библиотека не привязывает.

{{ NgDocActions.demo('MenubarHintsDemo') }}

## Пункты-флажки

`mui-menubar-checkbox-item` включает и выключает параметр: `[(checked)]`.

{{ NgDocActions.demo('MenubarCheckboxDemo') }}

## Группа переключателей

`mui-menubar-radio-group` с `[(value)]` содержит `mui-menubar-radio-item`, у каждого свой `value`; выбран один из них.

{{ NgDocActions.demo('MenubarRadioDemo') }}

## Пункты со значками

Значок пункта (или подменю) задаётся как `<ng-template #icon>` внутри него.

{{ NgDocActions.demo('MenubarIconsDemo') }}

## Подписи групп

`mui-menubar-group` собирает пункты под заголовком — его `label`.

{{ NgDocActions.demo('MenubarGroupsDemo') }}

## Playground

{{ NgDocActions.playground('MenubarPlayground') }}

## Особенности Angular

- **Дополнительная peer-зависимость.** Компонентам нужен `@base-ui/react` (`npm install @base-ui/react`); это необязательный peer пакета, и импортирует его только `ngx-mui-material/menubar` (ADR 0012). Остальные точки входа работают без него.
- Меню и их пункты собирают родители (ADR 0004): `@for` и `@if` работают, `(click)` на пункте срабатывает. Всё остальное, положенное прямо в `mui-menubar`, меню, группу или подменю, не отображается.
- Всплывающие меню рендерятся в портале на `document.body`, как в Base UI.

## Доступность

Base UI даёт строке `role="menubar"`, кнопкам и пунктам — роли шаблона WAI-ARIA menu bar, а также клавиатурную навигацию (стрелки, Home/End, поиск по набору, Escape). Задайте строке `aria-label`.

## API

`MuiMenubar`, `MuiMenubarMenu`, `MuiMenubarItem`, `MuiMenubarCheckboxItem`, `MuiMenubarRadioGroup`, `MuiMenubarRadioItem`, `MuiMenubarSeparator`, `MuiMenubarGroup`, `MuiMenubarSubmenu`. API Base UI: <https://base-ui.com/react/components/menubar>.
