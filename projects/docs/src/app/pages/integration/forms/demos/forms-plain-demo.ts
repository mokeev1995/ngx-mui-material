import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-forms-plain-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field [label]="t({ en: 'Name', ru: 'Имя' })" [(value)]="name" />
    <p>
      {{ t({ en: 'Signal value:', ru: 'Значение сигнала:' }) }} <code>{{ name() || '—' }}</code>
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
export class FormsPlainDemo {
  protected readonly t = t;
  protected readonly name = signal('');
}
