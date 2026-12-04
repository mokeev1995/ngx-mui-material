import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiNumberField } from 'ngx-mui-material/number-field';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-number-field-limits-demo',
  imports: [MuiNumberField],
  template: `
    <mui-number-field
      [(value)]="seats"
      [min]="1"
      [max]="10"
      [step]="2"
      [snapOnStep]="true"
      [label]="t({ en: 'Seats (1–10, step 2)', ru: 'Места (1–10, шаг 2)' })"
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
export class NumberFieldLimitsDemo {
  protected readonly t = t;
  protected readonly seats = signal<number | null>(3);
}
