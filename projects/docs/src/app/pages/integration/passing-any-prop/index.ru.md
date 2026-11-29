Каждый собственный prop компонента MUI — это input. Остальное покрывают две директивы:

- `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `title`, `tabindex`, `role` и `data-testid` на хосте передаются MUI-элементу (и снимаются с хоста);
- `[muiProps]` передаёт любой другой prop, например `data-*`-атрибут или обработчик, который MUI передаёт корневому элементу:

```html
<mui-button aria-label="Save" [muiProps]="{ 'data-section': 'toolbar' }">Save</mui-button>
```

Props из `[muiProps]` применяются последними.
