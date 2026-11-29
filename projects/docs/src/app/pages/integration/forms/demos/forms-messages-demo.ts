import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-forms-messages-demo',
  imports: [ReactiveFormsModule, MuiTextField],
  template: `
    <form [formGroup]="form">
      <mui-text-field [label]="t({ en: 'Email', ru: 'Почта' })" formControlName="email" />
      <mui-text-field
        [label]="t({ en: 'Password', ru: 'Пароль' })"
        type="password"
        formControlName="password"
      />
    </form>
    <p>
      {{
        t({
          en: 'Both fields are empty and invalid: click into a field and leave it.',
          ru: 'Оба поля пусты и невалидны: щёлкните в поле и уйдите из него.',
        })
      }}
    </p>
  `,
  styles: `
    :host form,
    :host > div {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormsMessagesDemo {
  protected readonly t = t;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['ab', [Validators.minLength(8)]],
  });
}
