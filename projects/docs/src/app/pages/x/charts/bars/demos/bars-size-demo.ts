import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-bars-size-demo',
  imports: [MuiSlider, MuiBarChart],
  template: `
    <div class="controls">
      <span>{{ labels.category }}</span>
      <mui-slider
        [aria-label]="labels.category"
        valueLabelDisplay="auto"
        [min]="0"
        [max]="0.8"
        [step]="0.1"
        [(value)]="categoryGap"
      />
      <span>{{ labels.bar }}</span>
      <mui-slider
        [aria-label]="labels.bar"
        valueLabelDisplay="auto"
        [min]="0"
        [max]="0.8"
        [step]="0.1"
        [(value)]="barGap"
      />
    </div>
    <mui-bar-chart [xAxis]="xAxis()" [series]="series" [height]="280" />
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
export class BarsSizeDemo {
  protected readonly labels = {
    category: t({ en: 'Gap between categories', ru: 'Зазор между категориями' }),
    bar: t({ en: 'Gap between bars', ru: 'Зазор между столбцами' }),
  };
  protected readonly categoryGap = signal<number | number[]>(0.2);
  protected readonly barGap = signal<number | number[]>(0.1);
  protected readonly xAxis = computed(() => [
    {
      scaleType: 'band' as const,
      data: MONTHS,
      categoryGapRatio: this.categoryGap() as number,
      barGapRatio: this.barGap() as number,
    },
  ]);
  protected readonly series = [
    { data: SALES, label: SALES_LABEL },
    { data: COSTS, label: COSTS_LABEL },
  ];
}
