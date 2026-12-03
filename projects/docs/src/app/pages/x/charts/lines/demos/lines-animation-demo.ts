import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiButton, MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { MONTHS, SALES, SALES_LABEL, seeded, shuffle } from '../../sample';

@Component({
  selector: 'docs-lines-animation-demo',
  imports: [MuiButton, MuiFormControlLabel, MuiSwitch, MuiLineChart],
  template: `
    <div class="controls">
      <mui-button variant="outlined" (click)="reshuffle()">{{ labels.shuffle }}</mui-button>
      <mui-form-control-label [label]="labels.skip"
        ><mui-switch [(checked)]="skip"
      /></mui-form-control-label>
    </div>
    <mui-line-chart [xAxis]="xAxis" [series]="series()" [skipAnimation]="skip()" [height]="300" />
  `,
  styles: `
    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
    }
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinesAnimationDemo {
  protected readonly labels = {
    shuffle: t({ en: 'New data', ru: 'Новые данные' }),
    skip: t({ en: 'Skip animation', ru: 'Без анимации' }),
  };
  private readonly random = seeded(7);
  protected readonly skip = signal(false);
  protected readonly xAxis = [{ scaleType: 'point' as const, data: MONTHS }];
  private readonly data = signal(SALES);
  protected readonly series = computed(() => [{ data: this.data(), label: SALES_LABEL }]);

  protected reshuffle(): void {
    this.data.set(shuffle(SALES, this.random));
  }
}
