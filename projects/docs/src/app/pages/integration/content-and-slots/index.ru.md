React-компоненты получают содержимое через `children` и через props, в которых лежат элементы (`startIcon`, `action`, `label`) или функции, возвращающие элементы (`renderValue`, `renderOption`). В Angular всё это — шаблоны.

## Содержимое — это `children`

То, что вы пишете между тегами, становится `children` в MUI. Привязки, пайпы, `@if` и `@for` внутри работают как обычно, а вложенные обёртки рендерятся внутри своего родителя в MUI.

{% raw %}
```html
<mui-button variant="contained">Сохранено: {{ count() }}</mui-button>
```
{% endraw %}

## Props-элементы: `reactSlot`

Prop, принимающий элемент, принимает строку через свой input или любой шаблон через `<ng-template reactSlot="name">`:

```html
<mui-button>
  <ng-template reactSlot="startIcon"><app-icon name="send" /></ng-template>
  Отправить
</mui-button>
```

`ReactSlot` импортируется из `ngx-react-interop`. Шаблон сохраняет свой контекст Angular: сигналы, inputs и события компонента, в котором он объявлен.

## Render props: `reactSlotParams`

Для prop-функции (`renderValue(value)`) назовите её аргументы в `reactSlotParams`: они становятся контекстом шаблона, первый — ещё и как `$implicit`:

{% raw %}
```html
<ng-template reactSlot="renderValue" [reactSlotParams]="['value']" let-value>
  Выбрано: {{ value.length }}
</ng-template>
```
{% endraw %}

## Дети, которых MUI пересчитывает или клонирует

Некоторые компоненты MUI смотрят на своих детей: пересчитывают их (группы кнопок), клонируют с дополнительными props (вкладки, шаги) или ждут их прямыми DOM-детьми (списки, таблицы, SVG-графики). Их обёртки это учитывают, поэтому компоненты вкладываются так же, как в React. На странице каждого компонента сказано, что относится к нему.
