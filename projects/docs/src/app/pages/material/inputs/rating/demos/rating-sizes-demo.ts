import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRating } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-rating-sizes-demo',
  imports: [MuiRating],
  template: `
    <mui-rating size="small" [value]="2" aria-label="small" />
    <mui-rating [value]="2" aria-label="medium" />
    <mui-rating size="large" [value]="2" aria-label="large" />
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
export class RatingSizesDemo {
  protected readonly t = t;
}
