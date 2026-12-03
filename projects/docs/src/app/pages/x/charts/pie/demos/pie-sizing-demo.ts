import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPieChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pie-sizing-demo',
  imports: [MuiPieChart],
  template: ` <mui-pie-chart [series]="series" [height]="240" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PieSizingDemo {
  protected readonly data = [
    { id: 'web', value: 45, label: t({ en: 'Web', ru: 'Сайт' }) },
    { id: 'mobile', value: 30, label: t({ en: 'Mobile', ru: 'Приложение' }) },
    { id: 'store', value: 15, label: t({ en: 'Store', ru: 'Магазин' }) },
    { id: 'phone', value: 10, label: t({ en: 'Phone', ru: 'Телефон' }) },
  ];
  // A half pie: the angles limit the arc, the center moves down.
  protected readonly series = [
    { data: this.data, startAngle: -90, endAngle: 90, outerRadius: 110, cy: '75%' },
  ];
}
