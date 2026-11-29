import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiButton, MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-forms-reactive-demo',
  imports: [ReactiveFormsModule, MuiTextField, MuiButton],
  template: `
    <form [formGroup]="form" (ngSubmit)="sent.set(form.valid)">
      <mui-text-field [label]="t({ en: 'Email', ru: 'Почта' })" formControlName="email" />
      <mui-text-field [label]="t({ en: 'Name', ru: 'Имя' })" formControlName="name" />
      <mui-button type="submit" variant="contained">{{
        t({ en: 'Register', ru: 'Зарегистрироваться' })
      }}</mui-button>
    </form>
    @if (sent()) {
      <p>{{ t({ en: 'Sent.', ru: 'Отправлено.' }) }}</p>
    }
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
export class FormsReactiveDemo {
  protected readonly t = t;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    name: ['', [Validators.required, Validators.minLength(2)]],
  });
  protected readonly sent = signal(false);
}
