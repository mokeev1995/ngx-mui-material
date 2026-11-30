import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAlert, MuiButton, MuiSnackbar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-snackbar-alert-demo',
  imports: [MuiAlert, MuiButton, MuiSnackbar],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Open success snackbar', ru: 'Показать уведомление об успехе' }) }}
    </mui-button>
    <mui-snackbar [open]="open()" [autoHideDuration]="6000" (closed)="open.set(false)">
      <mui-alert
        severity="success"
        variant="filled"
        [closable]="true"
        (closed)="open.set(false)"
        [sx]="{ width: '100%' }"
      >
        {{ t({ en: 'This is a success message!', ru: 'Всё получилось!' }) }}
      </mui-alert>
    </mui-snackbar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnackbarAlertDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
