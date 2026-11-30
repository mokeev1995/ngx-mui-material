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
  selector: 'docs-dialog-fullscreen-demo',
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
      {{ t({ en: 'Open full-screen dialog', ru: 'Открыть на весь экран' }) }}
    </mui-button>
    <mui-dialog [open]="open()" [fullScreen]="true" (closed)="open.set(false)">
      <mui-dialog-title>{{ t({ en: 'Full screen', ru: 'На весь экран' }) }}</mui-dialog-title>
      <mui-dialog-content>
        <mui-dialog-content-text>
          {{ t({ en: 'This dialog fills the viewport.', ru: 'Этот диалог занимает всё окно.' }) }}
        </mui-dialog-content-text>
      </mui-dialog-content>
      <mui-dialog-actions>
        <mui-button (click)="open.set(false)">{{ t({ en: 'Close', ru: 'Закрыть' }) }}</mui-button>
      </mui-dialog-actions>
    </mui-dialog>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogFullscreenDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
