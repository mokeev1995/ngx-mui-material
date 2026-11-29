import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiRating } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-rating-hover-demo',
  imports: [MuiRating],
  template: `
    <mui-rating
      aria-label="Rating with labels"
      [(value)]="value"
      [precision]="0.5"
      (changeActive)="hover.set($event)"
    />
    <span>{{ labels[hover() !== -1 ? hover() : (value() ?? 0)] }}</span>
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
export class RatingHoverDemo {
  protected readonly t = t;
  protected readonly value = signal<number | null>(2);
  protected readonly hover = signal(-1);
  protected readonly labels: Record<number, string> = {
    0: '',
    0.5: 'Useless',
    1: 'Useless+',
    1.5: 'Poor',
    2: 'Poor+',
    2.5: 'Ok',
    3: 'Ok+',
    3.5: 'Good',
    4: 'Good+',
    4.5: 'Excellent',
    5: 'Excellent+',
  };
}
