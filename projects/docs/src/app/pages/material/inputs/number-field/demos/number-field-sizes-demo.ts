import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiNumberField } from 'ngx-mui-material/number-field';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-number-field-sizes-demo',
  imports: [MuiNumberField],
  template: `
    <mui-number-field size="small" [(value)]="a" label="Small" />
    <mui-number-field size="medium" [(value)]="b" label="Medium" />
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
export class NumberFieldSizesDemo {
  protected readonly t = t;
  protected readonly a = signal<number | null>(1);
  protected readonly b = signal<number | null>(2);
}
