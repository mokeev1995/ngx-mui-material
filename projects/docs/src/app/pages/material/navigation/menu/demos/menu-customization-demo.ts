import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiMenu, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-menu-customization-demo',
  imports: [MuiButton, MuiMenu, MuiMenuItem],
  template: `
    <mui-button variant="outlined" aria-haspopup="true" (click)="show($event)">
      {{ t({ en: 'Open styled menu', ru: 'Открыть оформленное меню' }) }}
    </mui-button>
    <mui-menu
      [open]="anchor() !== null"
      [anchorEl]="anchor()"
      [slotProps]="paper"
      (closed)="close()"
    >
      <mui-menu-item (click)="close()">{{ t({ en: 'Edit', ru: 'Изменить' }) }}</mui-menu-item>
      <mui-menu-item (click)="close()">{{
        t({ en: 'Duplicate', ru: 'Дублировать' })
      }}</mui-menu-item>
    </mui-menu>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuCustomizationDemo {
  protected readonly t = t;
  protected readonly anchor = signal<HTMLElement | null>(null);
  protected readonly paper = {
    paper: {
      sx: {
        mt: 1,
        borderRadius: 3,
        minWidth: 180,
        '& .MuiMenuItem-root:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
      },
    },
  };

  protected show(event: Event): void {
    this.anchor.set((event.target as Element).closest('button'));
  }

  protected close(): void {
    this.anchor.set(null);
  }
}
