import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAlert, MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-alert-dismiss-demo',
  imports: [MuiAlert, MuiButton],
  template: `
    @if (open()) {
      <mui-alert severity="info" [closable]="true" (closed)="open.set(false)">
        {{
          t({
            en: 'Close me: the alert leaves the template.',
            ru: 'Закройте меня: сообщение уберётся из шаблона.',
          })
        }}
      </mui-alert>
    } @else {
      <mui-button variant="outlined" (click)="open.set(true)">
        {{ t({ en: 'Show the alert', ru: 'Показать сообщение' }) }}
      </mui-button>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertDismissDemo {
  protected readonly t = t;
  protected readonly open = signal(true);
}
