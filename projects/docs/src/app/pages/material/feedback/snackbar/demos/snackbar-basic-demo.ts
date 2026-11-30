import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import CloseIcon from '@mui/icons-material/Close';
import { MuiButton, MuiIconButton, MuiSnackbar } from 'ngx-mui-material/material';
import { ReactComponentHost, ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-snackbar-basic-demo',
  imports: [MuiButton, MuiIconButton, MuiSnackbar, ReactComponentHost, ReactSlot],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Open snackbar', ru: 'Показать уведомление' }) }}
    </mui-button>
    <mui-snackbar
      [open]="open()"
      [autoHideDuration]="6000"
      [message]="t({ en: 'Note archived', ru: 'Заметка в архиве' })"
      (closed)="close($event)"
    >
      <ng-template reactSlot="action">
        <mui-button color="secondary" size="small" (click)="open.set(false)">
          {{ t({ en: 'Undo', ru: 'Отменить' }) }}
        </mui-button>
        <mui-icon-button
          size="small"
          color="inherit"
          [aria-label]="t({ en: 'Close', ru: 'Закрыть' })"
          (click)="open.set(false)"
        >
          <react-component [component]="CloseIcon" fontSize="small" />
        </mui-icon-button>
      </ng-template>
    </mui-snackbar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnackbarBasicDemo {
  protected readonly t = t;
  protected readonly CloseIcon = CloseIcon;
  protected readonly open = signal(false);

  protected close(reason: string): void {
    // A click elsewhere on the page ("clickaway") must not dismiss the message.
    if (reason !== 'clickaway') this.open.set(false);
  }
}
