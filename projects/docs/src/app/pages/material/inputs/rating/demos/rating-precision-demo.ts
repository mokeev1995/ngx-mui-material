import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRating } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-rating-precision-demo',
  imports: [MuiRating],
  template: ` <mui-rating aria-label="Half" [value]="2.5" [precision]="0.5" /> `,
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
export class RatingPrecisionDemo {
  protected readonly t = t;
}
