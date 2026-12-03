import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiScatterChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { points } from '../../sample';

@Component({
  selector: 'docs-scatter-basic-demo',
  imports: [MuiScatterChart],
  template: ` <mui-scatter-chart [series]="series" [height]="260" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScatterBasicDemo {
  protected readonly series = [
    { data: points(40, 1), label: t({ en: 'Group A', ru: 'Группа A' }) },
    {
      data: points(40, 2).map((p) => ({ ...p, y: p.y + 20 })),
      label: t({ en: 'Group B', ru: 'Группа B' }),
    },
  ];
}
