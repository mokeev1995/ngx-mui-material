React components take content as `children` and as props that hold elements (`startIcon`, `action`, `label`) or functions that return elements (`renderValue`, `renderOption`). In Angular all of them are templates.

## Content is `children`

What you put between the tags is the MUI `children`. Angular bindings, pipes, `@if` and `@for` inside it work as usual, and nested wrappers render inside their MUI parent.

{% raw %}
```html
<mui-button variant="contained">Saved {{ count() }} items</mui-button>
```
{% endraw %}

## Element props: `reactSlot`

A prop that takes an element accepts a plain string through its input, or any template through `<ng-template reactSlot="name">`:

```html
<mui-button>
  <ng-template reactSlot="startIcon"><app-icon name="send" /></ng-template>
  Send
</mui-button>
```

Import `ReactSlot` from `ngx-react-interop`. The template keeps its Angular context: signals, inputs and events of the component that declares it.

## Render props: `reactSlotParams`

For a prop that is a function (`renderValue(value)`), name its arguments with `reactSlotParams`; they become the template context, the first one also as `$implicit`:

{% raw %}
```html
<ng-template reactSlot="renderValue" [reactSlotParams]="['value']" let-value>
  {{ value.length }} selected
</ng-template>
```
{% endraw %}

## Children that MUI counts or clones

Some MUI components look at their children: they count them (button groups), clone them with extra props (tabs, steppers) or need them as direct DOM children (lists, tables, SVG charts). Their wrappers handle this, so you nest components as in React. Each component page explains what applies to it.
