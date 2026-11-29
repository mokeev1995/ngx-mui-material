Every component is a standalone Angular component named after its MUI counterpart: `Button` is `MuiButton` with the selector `mui-button`. Import it from the entry point of its package and use it in a template.

```ts
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';

@Component({
  selector: 'app-save',
  imports: [MuiButton],
  template: `
    <mui-button variant="contained" [loading]="saving()" (click)="save()">Save</mui-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Save {
  readonly saving = signal(false);
  save() {
    this.saving.set(true);
  }
}
```

The application provides MUI once, in `app.config.ts` (see Installation):

```ts
providers: [provideMui(withMuiTheme(theme))];
```

## Inputs

Each MUI prop is an input with the same name and type, so the MUI documentation applies as is: `variant`, `color`, `size`, `sx`, `slotProps`, … Text values can be written as attributes (`variant="contained"`); any other value is a property binding (`[disabled]="true"`, `[sx]="{ mt: 2 }"`). Inputs update the rendered component in place, without remounting it.

## Events

Bind native DOM events (`(click)`, `(keydown)`, `(focusin)`) on the element as usual. MUI callbacks that are not DOM events are outputs, and values that MUI changes are `model()`s with two-way binding: see Events and two-way binding.

## Content

Content between the tags becomes the MUI `children`. Props that take an element, such as `startIcon`, take an `<ng-template reactSlot="…">`: see Content and slots.

## Styling

The element of a component only wraps what MUI renders (`display: contents`), so `class` and `style` on it do not style the MUI element. Use `sx`, `className` or the theme.

## DOM attributes and other props

`id`, `aria-*`, `title`, `tabindex`, `role` and `data-testid` move to the element MUI renders. Props without an input go through `[muiProps]` (see Passing any prop).
