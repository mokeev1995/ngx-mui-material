import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiNumberField } from 'ngx-mui-material/number-field';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-number-field-format-demo',
  imports: [MuiNumberField],
  template: `
    <mui-number-field
      [(value)]="price"
      [format]="currency"
      locale="en-US"
      label="Price"
    ></mui-number-field>
    <mui-number-field
      [(value)]="share"
      [format]="percent"
      [step]="0.05"
      [min]="0"
      [max]="1"
      label="Share"
    />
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
export class NumberFieldFormatDemo {
  protected readonly t = t;
  protected readonly price = signal<number | null>(19.9);
  protected readonly share = signal<number | null>(0.25);
  protected readonly currency = { style: 'currency', currency: 'USD' } as const;
  protected readonly percent = { style: 'percent' } as const;
}
