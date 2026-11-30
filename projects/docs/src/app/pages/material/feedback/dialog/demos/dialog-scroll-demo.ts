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
  selector: 'docs-dialog-scroll-demo',
  imports: [
    MuiButton,
    MuiDialog,
    MuiDialogActions,
    MuiDialogContent,
    MuiDialogContentText,
    MuiDialogTitle,
  ],
  template: `
    <mui-button variant="outlined" (click)="open('paper')">scroll=paper</mui-button>
    <mui-button variant="outlined" (click)="open('body')">scroll=body</mui-button>
    <mui-dialog [open]="isOpen()" [scroll]="scroll()" (closed)="isOpen.set(false)">
      <mui-dialog-title>{{ t({ en: 'Terms', ru: 'Условия' }) }}</mui-dialog-title>
      <mui-dialog-content [dividers]="scroll() === 'paper'">
        <mui-dialog-content-text>
          @for (line of lines; track line) {
            {{
              t({
                en: 'Long text that makes the dialog scroll.',
                ru: 'Длинный текст, из-за которого диалог прокручивается.',
              })
            }}
          }
        </mui-dialog-content-text>
      </mui-dialog-content>
      <mui-dialog-actions>
        <mui-button (click)="isOpen.set(false)">{{ t({ en: 'Close', ru: 'Закрыть' }) }}</mui-button>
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
export class DialogScrollDemo {
  protected readonly t = t;
  protected readonly lines = Array.from({ length: 60 }, (_, i) => i);
  protected readonly isOpen = signal(false);
  protected readonly scroll = signal<'paper' | 'body'>('paper');

  protected open(scroll: 'paper' | 'body'): void {
    this.scroll.set(scroll);
    this.isOpen.set(true);
  }
}
