`mui-rich-tree-view` рисует дерево из данных: `items` — массив объектов с `id`, `label` и необязательными `children`. Импорт — из `ngx-mui-material/x-tree-view`. Дерево, написанное в шаблоне, — это [mui-simple-tree-view](/x/tree-view/simple-tree-view).

Документация MUI: <https://mui.com/x/react-tree-view/rich-tree-view/items/>.

## Элементы

Если в ваших объектах другие имена полей, их читают `getItemId`, `getItemLabel` и `getItemChildren`. `isItemDisabled` отключает элементы по правилу, а `loading` показывает состояние загрузки вместо элементов.

{{ NgDocActions.demo('RichTreeViewItemsDemo') }}

## Выбор

`multiSelect` и `checkboxSelection` работают так же, как в простом дереве. `selectionPropagation` связывает флажки: при включённых `parents` и `descendants` выбор родителя выбирает всех его детей, а родитель выбран, когда выбраны все дети.

{{ NgDocActions.demo('RichTreeViewSelectionDemo') }}

## Раскрытие

`[(expandedItems)]` хранит id раскрытых элементов, `(itemExpansionToggle)` сообщает о каждом переключении. Дети свёрнутого элемента не рисуются.

{{ NgDocActions.demo('RichTreeViewExpansionDemo') }}

## Оформление

`itemChildrenIndentation`, `itemHeight`, `sx` и `slots` / `slotProps` меняют вид. `itemHeight` задаёт и высоту строки для виртуализации.

{{ NgDocActions.demo('RichTreeViewCustomizationDemo') }}

## Оформление элементов

`slots.item` заменяет компонент, который рисует элемент, `slotProps.item` передаёт ему свойства, а `slots.expandIcon` и `slots.collapseIcon` меняют стрелки. Цвета и отступы задавайте через `sx` дерева и классы `MuiTreeItem-*`.

## Фокус

Клавиатурная навигация та же, что в простом дереве. `isItemDisabled` отключает элементы; `disabledItemsFocusable` позволяет фокусу попадать на них.

{{ NgDocActions.demo('RichTreeViewFocusDemo') }}

## Редактирование подписей

`isItemEditable` (флаг или функция от элемента) позволяет переименовывать элементы: `Enter` или двойной щелчок начинают правку, `Enter` сохраняет, `Escape` отменяет. `(itemLabelChange)` выдаёт `{ itemId, label }`; дерево не меняет ваши `items`, поэтому запишите новую подпись в свои данные.

{{ NgDocActions.demo('RichTreeViewLabelEditingDemo') }}

## Объект API

`injectTreeViewApiRef()` возвращает `{ apiRef, ready }`. Передайте `apiRef` дереву; когда `ready()` станет `true`, в `apiRef.current` появятся методы вроде `setItemExpansion`, `focusItem` и `getItem`. В типах они необязательные, поэтому вызывайте их через `?.()`.

{{ NgDocActions.demo('RichTreeViewApiRefDemo') }}

## Особенности Angular

Дерево сообщает об изменениях через выходы и не становится управляемым, пока вы не привяжете input. Тот же объект API работает и с `mui-simple-tree-view`. Виртуализация, ленивая загрузка и перестановка — возможности Pro (см. [Дерево: возможности Pro](/x/tree-view/tree-view-pro)).
