Every own prop of a MUI component is an input. Two directives cover the rest:

- `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `title`, `tabindex`, `role` and `data-testid` written on the host go to the MUI element (and are removed from the host);
- `[muiProps]` passes any other prop, for example a `data-*` attribute or an event handler MUI forwards to its root:

```html
<mui-button aria-label="Save" [muiProps]="{ 'data-section': 'toolbar' }">Save</mui-button>
```

Props from `[muiProps]` are applied last.
