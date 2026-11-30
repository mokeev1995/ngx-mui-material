import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { muiMediaQuery } from 'ngx-mui-material';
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
  selector: 'docs-dialog-responsive-demo',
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
      {{ t({ en: 'Open responsive dialog', ru: 'Открыть адаптивный диалог' }) }}
    </mui-button>
    <mui-dialog [open]="open()" [fullScreen]="fullScreen()" (closed)="open.set(false)">
      <mui-dialog-title>{{ t({ en: 'Responsive', ru: 'Адаптивный диалог' }) }}</mui-dialog-title>
      <mui-dialog-content>
        <mui-dialog-content-text>
          {{
            t({
              en: 'Full screen below the md breakpoint, a regular dialog above it. Resize the window.',
              ru: 'Во весь экран ниже точки md, обычный диалог выше. Измените размер окна.',
            })
          }}
        </mui-dialog-content-text>
      </mui-dialog-content>
      <mui-dialog-actions>
        <mui-button (click)="open.set(false)">{{ t({ en: 'Close', ru: 'Закрыть' }) }}</mui-button>
      </mui-dialog-actions>
    </mui-dialog>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogResponsiveDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly fullScreen = muiMediaQuery((theme) => theme.breakpoints.down('md'));
}
