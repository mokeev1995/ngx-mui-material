import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAlert, MuiButton, MuiCollapse } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-alert-transition-demo',
  imports: [MuiAlert, MuiButton, MuiCollapse],
  template: `
    <mui-collapse [in]="open()">
      <mui-alert severity="success" [closable]="true" (closed)="open.set(false)">
        {{ t({ en: 'Close me: I fold away.', ru: 'Закройте меня: я сворачиваюсь.' }) }}
      </mui-alert>
    </mui-collapse>
    <mui-button variant="outlined" [disabled]="open()" (click)="open.set(true)">
      {{ t({ en: 'Re-open', ru: 'Показать снова' }) }}
    </mui-button>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
      align-items: flex-start;
    }
    mui-collapse {
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertTransitionDemo {
  protected readonly t = t;
  protected readonly open = signal(true);
}
