import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRating } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-rating-customization-demo',
  imports: [MuiRating],
  template: `
    <mui-rating
      aria-label="Hearts"
      [value]="3"
      icon="♥"
      emptyIcon="♡"
      [sx]="{ color: 'crimson' }"
    />
    <mui-rating
      aria-label="Squares"
      [value]="2"
      [max]="4"
      icon="■"
      emptyIcon="□"
      [sx]="{ color: 'teal' }"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatingCustomizationDemo {
  protected readonly t = t;
}
