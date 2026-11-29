import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiButton, MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-forms-demo',
  imports: [ReactiveFormsModule, MuiTextField, MuiButton],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <mui-text-field
        [label]="t({ en: 'Email', ru: 'Почта' })"
        formControlName="email"
        type="email"
      />
      <mui-text-field [label]="t({ en: 'Name', ru: 'Имя' })" formControlName="name" />
      <mui-button type="submit" variant="contained">{{
        t({ en: 'Send', ru: 'Отправить' })
      }}</mui-button>
    </form>
    @if (sent()) {
      <p>{{ t({ en: 'Sent:', ru: 'Отправлено:' }) }} {{ sent() }}</p>
    }
  `,
  styles: `
    :host form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextFieldFormsDemo {
  protected readonly t = t;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    name: ['', [Validators.required, Validators.minLength(2)]],
  });
  protected readonly sent = signal('');

  protected submit(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) this.sent.set(JSON.stringify(this.form.getRawValue()));
  }
}
