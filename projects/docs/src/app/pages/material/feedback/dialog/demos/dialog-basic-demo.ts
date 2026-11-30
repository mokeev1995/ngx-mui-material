import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiButton,
  MuiDialog,
  MuiDialogActions,
  MuiDialogContent,
  MuiDialogContentText,
  MuiDialogTitle,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-dialog-basic-demo',
  imports: [
    MuiButton,
    MuiDialog,
    MuiDialogActions,
    MuiDialogContent,
    MuiDialogContentText,
    MuiDialogTitle,
  ],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Open alert dialog', ru: 'Открыть диалог' }) }}
    </mui-button>
    <mui-dialog [open]="open()" (closed)="reason.set($event); open.set(false)">
      <mui-dialog-title>{{
        t({ en: 'Use location service?', ru: 'Включить геолокацию?' })
      }}</mui-dialog-title>
      <mui-dialog-content>
        <mui-dialog-content-text>
          {{
            t({
              en: 'Let the app find your position to show places nearby, even when no app is running.',
              ru: 'Приложение определит ваше положение, чтобы показывать места рядом, даже когда оно закрыто.',
            })
          }}
        </mui-dialog-content-text>
      </mui-dialog-content>
      <mui-dialog-actions>
        <mui-button (click)="reason.set('disagree'); open.set(false)">
          {{ t({ en: 'Disagree', ru: 'Отказаться' }) }}
        </mui-button>
        <mui-button (click)="reason.set('agree'); open.set(false)">
          {{ t({ en: 'Agree', ru: 'Согласиться' }) }}
        </mui-button>
      </mui-dialog-actions>
    </mui-dialog>
    <p>{{ t({ en: 'Last result', ru: 'Последний результат' }) }}: {{ reason() ?? '—' }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogBasicDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly reason = signal<string | null>(null);
}
