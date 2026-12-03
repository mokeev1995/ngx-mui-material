import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { COSTS, COSTS_LABEL, MONTHS } from '../../sample';

@Component({
  selector: 'docs-lines-area-demo',
  imports: [MuiLineChart],
  template: ` <mui-line-chart [xAxis]="xAxis" [series]="series" [height]="260" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinesAreaDemo {
  protected readonly xAxis = [{ scaleType: 'point' as const, data: MONTHS }];
  protected readonly series = [
    { data: COSTS, label: COSTS_LABEL, area: true, stack: 'total', showMark: false },
    {
      data: [8, 12, 6, 14, 15, 13],
      label: t({ en: 'Taxes', ru: 'Налоги' }),
      area: true,
      stack: 'total',
      showMark: false,
    },
  ];
}
