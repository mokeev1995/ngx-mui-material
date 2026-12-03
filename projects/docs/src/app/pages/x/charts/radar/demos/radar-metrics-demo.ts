import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRadarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radar-metrics-demo',
  imports: [MuiRadarChart],
  template: ` <mui-radar-chart [radar]="radar" [series]="series" [height]="300" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadarMetricsDemo {
  // Each axis has its own range.
  protected readonly radar = {
    metrics: [
      { name: t({ en: 'Speed, km/h', ru: 'Скорость, км/ч' }), max: 300 },
      { name: t({ en: 'Acceleration, s', ru: 'Разгон, с' }), min: 2, max: 12 },
      { name: t({ en: 'Price, k€', ru: 'Цена, тыс. €' }), max: 150 },
      { name: t({ en: 'Range, km', ru: 'Запас хода, км' }), max: 800 },
    ],
  };
  protected readonly series = [
    { label: 'A', data: [250, 4, 120, 450] },
    { label: 'B', data: [180, 9, 40, 700] },
  ];
}
