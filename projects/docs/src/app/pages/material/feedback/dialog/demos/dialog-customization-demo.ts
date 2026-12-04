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
  selector: 'docs-dialog-customization-demo',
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
      {{ t({ en: 'Open a styled dialog', ru: 'Открыть оформленный диалог' }) }}
    </mui-button>
    <mui-dialog [open]="open()" [slotProps]="paper" (closed)="open.set(false)">
      <mui-dialog-title>{{
        t({ en: 'Styled paper', ru: 'Оформленная подложка' })
      }}</mui-dialog-title>
      <mui-dialog-content>
        <mui-dialog-content-text>{{
          t({
            en: 'Rounded corners and a colored border.',
            ru: 'Скруглённые углы и цветная рамка.',
          })
        }}</mui-dialog-content-text>
      </mui-dialog-content>
      <mui-dialog-actions>
        <mui-button (click)="open.set(false)">{{ t({ en: 'Close', ru: 'Закрыть' }) }}</mui-button>
      </mui-dialog-actions>
    </mui-dialog>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogCustomizationDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly paper = {
    paper: { sx: { borderRadius: 4, border: 2, borderColor: 'primary.main' } },
  };
}
