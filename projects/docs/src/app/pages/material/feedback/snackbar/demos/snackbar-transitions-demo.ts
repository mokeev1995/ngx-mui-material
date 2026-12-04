import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import Grow from '@mui/material/Grow';
import { MuiButton, MuiSnackbar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-snackbar-transitions-demo',
  imports: [MuiButton, MuiSnackbar],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Grow transition', ru: 'Переход Grow' }) }}
    </mui-button>
    <mui-snackbar
      [open]="open()"
      [autoHideDuration]="3000"
      [slots]="{ transition: Grow }"
      [transitionDuration]="600"
      [message]="t({ en: 'I grow in and out', ru: 'Я появляюсь и исчезаю' })"
      (closed)="open.set(false)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnackbarTransitionsDemo {
  protected readonly t = t;
  protected readonly Grow = Grow;
  protected readonly open = signal(false);
}
