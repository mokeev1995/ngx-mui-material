import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormField, email, form, minLength, required, submit } from '@angular/forms/signals';
import { MuiButton, MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-forms-signal-forms-demo',
  imports: [FormField, MuiTextField, MuiButton],
  template: `
    <form (submit)="$event.preventDefault(); send()">
      <mui-text-field [label]="t({ en: 'Email', ru: 'Почта' })" [formField]="registration.email" />
      <mui-text-field [label]="t({ en: 'Name', ru: 'Имя' })" [formField]="registration.name" />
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
export class FormsSignalFormsDemo {
  protected readonly t = t;
  private readonly model = signal({ email: '', name: '' });
  protected readonly registration = form(this.model, (path) => {
    required(path.email);
    email(path.email);
    required(path.name);
    minLength(path.name, 2);
  });
  protected readonly sent = signal(false);

  protected send(): void {
    // submit() marks every field touched, so invalid fields show their errors.
    void submit(this.registration, async () => this.sent.set(true));
  }
}
