import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MuiButton, MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-forms-template-driven-demo',
  imports: [FormsModule, MuiTextField, MuiButton],
  template: `
    <form #f="ngForm" (ngSubmit)="sent.set(f.valid ?? false)">
      <mui-text-field
        [label]="t({ en: 'Email', ru: 'Почта' })"
        name="email"
        [(ngModel)]="email"
        [required]="true"
      />
      <mui-text-field
        [label]="t({ en: 'Name', ru: 'Имя' })"
        name="name"
        [(ngModel)]="name"
        [required]="true"
        minlength="2"
      />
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
export class FormsTemplateDrivenDemo {
  protected readonly t = t;
  protected email = '';
  protected name = '';
  protected readonly sent = signal(false);
}
