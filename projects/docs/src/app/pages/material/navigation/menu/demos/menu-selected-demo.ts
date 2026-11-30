import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiMenu, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menu-selected-demo',
  imports: [MuiButton, MuiMenu, MuiMenuItem],
  template: `
    <mui-button variant="outlined" (click)="show($event)">
      {{ t({ en: 'Sort by', ru: 'Сортировать' }) }}: {{ options[selected()] }}
    </mui-button>
    <mui-menu
      variant="selectedMenu"
      [open]="anchor() !== null"
      [anchorEl]="anchor()"
      (closed)="anchor.set(null)"
    >
      @for (option of options; track option; let i = $index) {
        <mui-menu-item [selected]="i === selected()" (click)="choose(i)">{{
          option
        }}</mui-menu-item>
      }
    </mui-menu>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuSelectedDemo {
  protected readonly t = t;
  protected readonly options = ['Name', 'Date', 'Size'];
  protected readonly anchor = signal<HTMLElement | null>(null);
  protected readonly selected = signal(0);

  protected show(event: Event): void {
    this.anchor.set((event.target as Element).closest('button'));
  }

  protected choose(index: number): void {
    this.selected.set(index);
    this.anchor.set(null);
  }
}
