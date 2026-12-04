import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { DialogProps } from '@mui/material/Dialog';
import Slide from '@mui/material/Slide';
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
  selector: 'docs-dialog-transitions-demo',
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
      {{ t({ en: 'Slide in a dialog', ru: 'Диалог со сдвигом' }) }}
    </mui-button>
    <mui-dialog
      [open]="open()"
      [slots]="{ transition: Slide }"
      [slotProps]="slotProps"
      [keepMounted]="true"
      (closed)="open.set(false)"
    >
      <mui-dialog-title>{{ t({ en: 'Slide transition', ru: 'Переход Slide' }) }}</mui-dialog-title>
      <mui-dialog-content>
        <mui-dialog-content-text>{{
          t({ en: 'The dialog slides up from the bottom.', ru: 'Диалог выезжает снизу.' })
        }}</mui-dialog-content-text>
      </mui-dialog-content>
      <mui-dialog-actions>
        <mui-button (click)="open.set(false)">{{ t({ en: 'Close', ru: 'Закрыть' }) }}</mui-button>
      </mui-dialog-actions>
    </mui-dialog>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogTransitionsDemo {
  protected readonly t = t;
  protected readonly Slide = Slide;
  /** `direction` belongs to `Slide`, which the typings of the dialog slot do not know. */
  protected readonly slotProps = {
    transition: { direction: 'up' },
  } as unknown as DialogProps['slotProps'];
  protected readonly open = signal(false);
}
