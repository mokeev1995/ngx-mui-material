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
  selector: 'docs-dialog-sizes-demo',
  imports: [
    MuiButton,
    MuiDialog,
    MuiDialogActions,
    MuiDialogContent,
    MuiDialogContentText,
    MuiDialogTitle,
  ],
  template: `
    @for (size of sizes; track size) {
      <mui-button variant="outlined" (click)="maxWidth.set(size); open.set(true)">{{
        size
      }}</mui-button>
    }
    <mui-dialog
      [open]="open()"
      [maxWidth]="maxWidth()"
      [fullWidth]="true"
      (closed)="open.set(false)"
    >
      <mui-dialog-title>{{ t({ en: 'Optional sizes', ru: 'Размеры' }) }}</mui-dialog-title>
      <mui-dialog-content>
        <mui-dialog-content-text>
          {{
            t({
              en: 'The dialog is as wide as maxWidth allows, because fullWidth is on.',
              ru: 'Диалог занимает ширину, которую разрешает maxWidth, потому что включён fullWidth.',
            })
          }}
        </mui-dialog-content-text>
      </mui-dialog-content>
      <mui-dialog-actions>
        <mui-button (click)="open.set(false)">{{ t({ en: 'Close', ru: 'Закрыть' }) }}</mui-button>
      </mui-dialog-actions>
    </mui-dialog>
  `,
  styles: `
    :host {
      display: flex;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogSizesDemo {
  protected readonly t = t;
  protected readonly sizes = ['xs', 'sm', 'md', 'lg'] as const;
  protected readonly open = signal(false);
  protected readonly maxWidth = signal<(typeof this.sizes)[number]>('sm');
}
