import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiRating } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-rating-basic-demo',
  imports: [MuiRating],
  template: `
    <mui-rating aria-label="Rating" [(value)]="value" />
    <span>{{ value() ?? '—' }}</span>
    <mui-rating aria-label="Read only" [value]="3" [readOnly]="true" />
    <mui-rating aria-label="Disabled" [value]="2" [disabled]="true" />
    <mui-rating aria-label="No value" [value]="null" />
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
export class RatingBasicDemo {
  protected readonly t = t;
  protected readonly value = signal<number | null>(2);
}
