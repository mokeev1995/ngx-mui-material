Каждый компонент — standalone-компонент Angular с именем как у аналога в MUI: `Button` — это `MuiButton` с селектором `mui-button`. Импортируйте его из entry point своего пакета и используйте в шаблоне.

```ts
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';

@Component({
  selector: 'app-save',
  imports: [MuiButton],
  template: `
    <mui-button variant="contained" [loading]="saving()" (click)="save()">Сохранить</mui-button>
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

Приложение подключает MUI один раз, в `app.config.ts` (см. «Установка»):

```ts
providers: [provideMui(withMuiTheme(theme))];
```

## Inputs

Каждый prop MUI — input с тем же именем и типом, поэтому документация MUI подходит без изменений: `variant`, `color`, `size`, `sx`, `slotProps`, … Строки можно писать атрибутами (`variant="contained"`), остальные значения — привязкой свойства (`[disabled]="true"`, `[sx]="{ mt: 2 }"`). Inputs обновляют отрисованный компонент на месте, без пересоздания.

## События

Нативные DOM-события (`(click)`, `(keydown)`, `(focusin)`) подключайте на элементе как обычно. Колбэки MUI, которые не являются DOM-событиями, — это outputs, а значения, которые меняет MUI, — `model()` с двусторонней привязкой: см. «События и двусторонняя привязка».

## Содержимое

Содержимое между тегами становится `children` в MUI. Props, принимающие элемент, например `startIcon`, принимают `<ng-template reactSlot="…">`: см. «Содержимое и слоты».

## Стили

Элемент компонента только оборачивает то, что рендерит MUI (`display: contents`), поэтому `class` и `style` на нём не стилизуют элемент MUI. Используйте `sx`, `className` или тему.

## DOM-атрибуты и прочие props

`id`, `aria-*`, `title`, `tabindex`, `role` и `data-testid` переносятся на элемент, который рендерит MUI. Props без input передаются через `[muiProps]` (см. «Любые props»).
