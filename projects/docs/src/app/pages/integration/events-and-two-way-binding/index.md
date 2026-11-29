MUI reports changes with callback props (`onChange`, `onClose`, `onDelete`). The wrappers turn them into Angular outputs and `model()` signals by fixed rules, the same for every component.

## Two-way binding: `model()`

A value that MUI changes is a `model()`, so it supports `[(…)]`:

- a value with its own `on<Value>Change` callback, e.g. `paginationModel` + `onPaginationModelChange` → `[(paginationModel)]`;
- a value with a plain `onChange`, e.g. `value` of `ToggleButtonGroup`, `Slider`, `Tabs`, `checked` of `Checkbox` → `[(value)]`, `[(checked)]`.

```html
<mui-toggle-button-group [exclusive]="true" [(value)]="alignment">…</mui-toggle-button-group>
```

`[(value)]` is `[value]` plus `(valueChange)`. A `model()` takes the new value as soon as MUI reports it, even with a one-way `[value]`. To refuse a change, set the model back through a template reference:

```html
<mui-toggle-button-group
  #group
  [exclusive]="true"
  [value]="view()"
  (valueChange)="$event === null ? group.value.set(view()) : view.set($event)"
  >…</mui-toggle-button-group
>
```

## Outputs

Any other callback `onFooBar` becomes the output `fooBar` (`onDelete` → `(delete)`, `onInputChange` → `(inputChange)`). An output emits one value: the significant argument of the callback (the value rather than the event), or an object when several arguments matter.

When the name would be a DOM event, the output gets a past-tense name: `onClose` → `(closed)`, `onOpen` → `(opened)`, `onChange` → `(changed)`, `onError` → `(errored)`. An output named `close` would also catch DOM `close` events that bubble to the element.

## DOM events stay DOM events

`onClick`, `onKeyDown`, `onFocus`, `onBlur`, … are not outputs. MUI renders inside the element of the wrapper, so bind the native events on it: `(click)`, `(keydown)`, `(focusin)`, `(focusout)`. They fire once, with the native event.

```html
<mui-button (click)="save()">Save</mui-button>
```

## `open` stays an input

Dialogs, menus and drawers (stages 12–15) do not close themselves: MUI asks the parent with `onClose`, and the parent sets `open`. So `open` is an input and `(closed)` tells you why MUI wants to close (`backdropClick`, `escapeKeyDown`).

```html
<mui-dialog [open]="open()" (closed)="open.set(false)">…</mui-dialog>
```
