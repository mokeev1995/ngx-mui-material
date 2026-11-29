MUI сообщает об изменениях через колбэки (`onChange`, `onClose`, `onDelete`). Обёртки превращают их в outputs и `model()` Angular по фиксированным правилам, одинаковым для всех компонентов.

## Двусторонняя привязка: `model()`

Значение, которое меняет MUI, — это `model()`, поэтому работает `[(…)]`:

- значение со своим колбэком `on<Value>Change`, например `paginationModel` + `onPaginationModelChange` → `[(paginationModel)]`;
- значение с обычным `onChange`, например `value` у `ToggleButtonGroup`, `Slider`, `Tabs`, `checked` у `Checkbox` → `[(value)]`, `[(checked)]`.

```html
<mui-toggle-button-group [exclusive]="true" [(value)]="alignment">…</mui-toggle-button-group>
```

`[(value)]` — это `[value]` плюс `(valueChange)`. `model()` принимает новое значение сразу, как только MUI о нём сообщает, даже при односторонней `[value]`. Чтобы отклонить изменение, верните значение модели через ссылку из шаблона:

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

Любой другой колбэк `onFooBar` становится output `fooBar` (`onDelete` → `(delete)`, `onInputChange` → `(inputChange)`). Output отдаёт одно значение: значимый аргумент колбэка (значение, а не событие) или объект, если важны несколько аргументов.

Если имя совпадает с DOM-событием, output получает имя в прошедшем времени: `onClose` → `(closed)`, `onOpen` → `(opened)`, `onChange` → `(changed)`, `onError` → `(errored)`. Output с именем `close` ловил бы и DOM-события `close`, всплывающие к элементу.

## DOM-события остаются DOM-событиями

`onClick`, `onKeyDown`, `onFocus`, `onBlur`, … — не outputs. MUI рендерит внутри элемента обёртки, поэтому подписывайтесь на нативные события на нём: `(click)`, `(keydown)`, `(focusin)`, `(focusout)`. Они срабатывают один раз и приходят с нативным событием.

```html
<mui-button (click)="save()">Сохранить</mui-button>
```

## `open` остаётся input

Диалоги, меню и выдвижные панели (этапы 12–15) не закрываются сами: MUI спрашивает родителя через `onClose`, а родитель задаёт `open`. Поэтому `open` — input, а `(closed)` сообщает, почему MUI хочет закрыться (`backdropClick`, `escapeKeyDown`).

```html
<mui-dialog [open]="open()" (closed)="open.set(false)">…</mui-dialog>
```
