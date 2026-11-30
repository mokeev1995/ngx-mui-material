import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  MuiButton,
  MuiDialog,
  MuiDialogActions,
  MuiDialogContent,
  MuiDialogContentText,
  MuiDialogTitle,
  MuiTextField,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-dialog-form-demo',
  imports: [
    MuiButton,
    MuiDialog,
    MuiDialogActions,
    MuiDialogContent,
    MuiDialogContentText,
    MuiDialogTitle,
    MuiTextField,
    ReactiveFormsModule,
  ],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Open form dialog', ru: 'Открыть диалог с формой' }) }}
    </mui-button>
    <mui-dialog [open]="open()" (closed)="open.set(false)">
      <mui-dialog-title>{{ t({ en: 'Subscribe', ru: 'Подписка' }) }}</mui-dialog-title>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <mui-dialog-content>
          <mui-dialog-content-text>
            {{
              t({
                en: 'Enter your email to get updates.',
                ru: 'Укажите почту, чтобы получать новости.',
              })
            }}
          </mui-dialog-content-text>
          <mui-text-field
            formControlName="email"
            type="email"
            variant="standard"
            margin="dense"
            [fullWidth]="true"
            [autoFocus]="true"
            [label]="t({ en: 'Email address', ru: 'Адрес почты' })"
          />
        </mui-dialog-content>
        <mui-dialog-actions>
          <mui-button (click)="open.set(false)">{{ t({ en: 'Cancel', ru: 'Отмена' }) }}</mui-button>
          <mui-button type="submit">{{ t({ en: 'Subscribe', ru: 'Подписаться' }) }}</mui-button>
        </mui-dialog-actions>
      </form>
    </mui-dialog>
    @if (subscribed(); as email) {
      <p>{{ t({ en: 'Subscribed', ru: 'Подписка оформлена' }) }}: {{ email }}</p>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogFormDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly subscribed = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  protected submit(): void {
    if (this.form.invalid) return;
    this.subscribed.set(this.form.getRawValue().email);
    this.open.set(false);
  }
}
