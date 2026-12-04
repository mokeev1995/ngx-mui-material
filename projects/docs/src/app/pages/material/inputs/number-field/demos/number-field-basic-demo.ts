import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiNumberField } from 'ngx-mui-material/number-field';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-number-field-basic-demo',
  imports: [MuiNumberField],
  template: `
    <mui-number-field [(value)]="guests" [label]="t({ en: 'Guests', ru: 'Гости' })" />
    <span>{{ t({ en: 'Guests:', ru: 'Гостей:' }) }} {{ guests() ?? '—' }}</span>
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
export class NumberFieldBasicDemo {
  protected readonly t = t;
  protected readonly guests = signal<number | null>(2);
}
