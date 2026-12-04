`mui-simple-tree-view` собирает дерево из элементов `mui-tree-item`: элемент, написанный внутри другого, становится его дочерним. У каждого элемента должен быть `itemId`, уникальный в дереве, и `label`. Оба компонента импортируются из `ngx-mui-material/x-tree-view`.

Документация MUI: <https://mui.com/x/react-tree-view/simple-tree-view/items/>.

## Элементы

Вкладывайте `mui-tree-item` на любую глубину. Элементы можно показывать и убирать через `@if` и `@for`; каждый занимает место там, где написан. Прямо в дереве держите только элементы: другие теги там не рисуются.

{{ NgDocActions.demo('SimpleTreeViewBasicDemo') }}

## Выбор

`multiSelect` разрешает несколько элементов, `checkboxSelection` добавляет каждому флажок, а `[(selectedItems)]` хранит id (один id или массив при `multiSelect`). `disableSelection` отключает выбор во всём дереве.

{{ NgDocActions.demo('SimpleTreeViewSelectionDemo') }}

## Раскрытие

`[(expandedItems)]` хранит id раскрытых элементов. По умолчанию элемент раскрывается по щелчку; с `expansionTrigger="iconContainer"` — только по стрелке. `(itemExpansionToggle)` сообщает id элемента, который раскрыли или свернули.

{{ NgDocActions.demo('SimpleTreeViewExpansionDemo') }}

## Оформление

`itemChildrenIndentation` задаёт отступ вложенных элементов, остальное настраивают `sx` и классы `MuiTreeItem-*`, а `slots` заменяют значки и другие части элемента.

{{ NgDocActions.demo('SimpleTreeViewCustomizationDemo') }}

## Фокус

Стрелки, `Home`, `End` и набор первых букв переносят фокус между элементами. Отключённый элемент пропускается, если не включён `disabledItemsFocusable`. `(itemFocus)` сообщает id элемента в фокусе.

{{ NgDocActions.demo('SimpleTreeViewFocusDemo') }}

## Доступность

Дерево следует шаблону WAI-ARIA tree: у него `role="tree"`, у элементов `role="treeitem"` с `aria-expanded` и `aria-selected`. Стрелки двигают фокус, `Enter` и `Space` выбирают, `Home` и `End` переходят к первому и последнему элементу. Задайте дереву имя через `aria-label` или `aria-labelledby`.

## Особенности Angular

У элемента дерева нет своего элемента в DOM, поэтому на нём работает только `(click)`; о щелчке по элементу сообщает `(itemClick)` самого дерева. `mui-tree-item` вне `mui-simple-tree-view` выбрасывает понятную ошибку. Для дерева из данных используйте [mui-rich-tree-view](/x/tree-view/rich-tree-view).
