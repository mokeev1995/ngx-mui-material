import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAlert, MuiButton } from 'ngx-mui-material/material';
import { ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-alert-actions-demo',
  imports: [MuiAlert, MuiButton, ReactSlot],
  template: `
    <mui-alert severity="success" [closable]="true" (closed)="closes.update((n) => n + 1)">
      {{
        t({
          en: 'Closable: the close button emits (closed).',
          ru: 'Закрываемое: кнопка вызывает (closed).',
        })
      }}
    </mui-alert>
    <mui-alert severity="info">
      {{ t({ en: 'A custom action.', ru: 'Своё действие.' }) }}
      <ng-template reactSlot="action">
        <mui-button color="inherit" size="small">{{
          t({ en: 'Undo', ru: 'Отменить' })
        }}</mui-button>
      </ng-template>
    </mui-alert>
    <p>{{ t({ en: 'Close clicks', ru: 'Нажатий на закрытие' }) }}: {{ closes() }}</p>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertActionsDemo {
  protected readonly t = t;
  protected readonly closes = signal(0);
}
