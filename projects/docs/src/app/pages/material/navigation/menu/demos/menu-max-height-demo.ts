import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiMenu, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menu-max-height-demo',
  imports: [MuiButton, MuiMenu, MuiMenuItem],
  template: `
    <mui-button variant="outlined" (click)="show($event)">{{
      t({ en: 'Pick a number', ru: 'Выберите число' })
    }}</mui-button>
    <mui-menu
      [open]="anchor() !== null"
      [anchorEl]="anchor()"
      [slotProps]="{ paper: { style: { maxHeight: '180px', width: '16ch' } } }"
      (closed)="anchor.set(null)"
    >
      @for (n of numbers; track n) {
        <mui-menu-item (click)="anchor.set(null)">{{ n }}</mui-menu-item>
      }
    </mui-menu>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuMaxHeightDemo {
  protected readonly t = t;
  protected readonly numbers = Array.from({ length: 20 }, (_, i) => i + 1);
  protected readonly anchor = signal<HTMLElement | null>(null);

  protected show(event: Event): void {
    this.anchor.set((event.target as Element).closest('button'));
  }
}
