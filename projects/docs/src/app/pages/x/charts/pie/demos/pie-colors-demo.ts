import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPieChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pie-colors-demo',
  imports: [MuiPieChart],
  template: ` <mui-pie-chart [series]="series" [colors]="palette" [height]="240" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PieColorsDemo {
  protected readonly data = [
    { id: 'web', value: 45, label: t({ en: 'Web', ru: 'Сайт' }) },
    { id: 'mobile', value: 30, label: t({ en: 'Mobile', ru: 'Приложение' }) },
    { id: 'store', value: 15, label: t({ en: 'Store', ru: 'Магазин' }) },
    { id: 'phone', value: 10, label: t({ en: 'Phone', ru: 'Телефон' }) },
  ];
  // A palette for every item, and one item with its own color.
  protected readonly palette = ['#00897b', '#5e35b1', '#fb8c00', '#546e7a'];
  protected readonly series = [
    { data: this.data.map((item) => (item.id === 'phone' ? { ...item, color: '#e53935' } : item)) },
  ];
}
