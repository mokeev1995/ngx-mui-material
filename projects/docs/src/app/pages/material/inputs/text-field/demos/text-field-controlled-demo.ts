import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTextField } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-controlled-demo',
  imports: [MuiTextField],
  template: `
    <mui-text-field [label]="t({ en: 'Controlled', ru: 'Управляемое' })" [(value)]="name" />
    <mui-text-field [label]="t({ en: 'Uncontrolled', ru: 'Неуправляемое' })" value="Hello" />
    <span>{{ t({ en: 'Value:', ru: 'Значение:' }) }} {{ name() || '—' }}</span>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextFieldControlledDemo {
  protected readonly t = t;
  protected readonly name = signal('');
}
