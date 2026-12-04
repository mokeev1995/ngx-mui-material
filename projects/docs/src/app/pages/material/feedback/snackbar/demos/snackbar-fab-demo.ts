import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiFab, MuiSnackbar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-snackbar-fab-demo',
  imports: [MuiButton, MuiFab, MuiSnackbar],
  template: `
    <div style="position: relative; height: 200px; transform: translateZ(0)">
      <mui-fab
        [aria-label]="t({ en: 'Add', ru: 'Добавить' })"
        [sx]="{ position: 'absolute', bottom: 16, right: 16 }"
        (click)="open.set(true)"
        >+</mui-fab
      >
      <mui-snackbar
        [open]="open()"
        [autoHideDuration]="3000"
        [sx]="{ position: 'absolute', bottom: 80 }"
        [message]="t({ en: 'Item added', ru: 'Элемент добавлен' })"
        (closed)="open.set(false)"
      />
    </div>
    <mui-button size="small" (click)="open.set(false)">{{
      t({ en: 'Hide', ru: 'Скрыть' })
    }}</mui-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnackbarFabDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
