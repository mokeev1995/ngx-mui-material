import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { MONTHS } from '../../sample';

@Component({
  selector: 'docs-lines-partial-demo',
  imports: [MuiLineChart],
  template: ` <mui-line-chart [xAxis]="xAxis" [series]="series" [height]="300" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinesPartialDemo {
  protected readonly xAxis = [{ scaleType: 'point' as const, data: MONTHS }];
  protected readonly series = [
    { data: [42, null, 38, 61, null, 66], label: t({ en: 'Gaps', ru: 'С разрывами' }) },
    {
      data: [30, null, 35, 44, null, 49],
      label: t({ en: 'connectNulls', ru: 'connectNulls' }),
      connectNulls: true,
    },
  ];
}
