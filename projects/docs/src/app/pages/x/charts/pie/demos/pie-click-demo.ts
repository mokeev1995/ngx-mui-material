import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiPieChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pie-click-demo',
  imports: [MuiPieChart],
  template: `
    <mui-pie-chart
      [series]="series"
      [height]="240"
      (itemClick)="clicked.set(data[$event.dataIndex]?.label)"
    />
    <p>{{ labels.clicked }}: {{ clicked() ?? '—' }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PieClickDemo {
  protected readonly data = [
    { id: 'web', value: 45, label: t({ en: 'Web', ru: 'Сайт' }) },
    { id: 'mobile', value: 30, label: t({ en: 'Mobile', ru: 'Приложение' }) },
    { id: 'store', value: 15, label: t({ en: 'Store', ru: 'Магазин' }) },
    { id: 'phone', value: 10, label: t({ en: 'Phone', ru: 'Телефон' }) },
  ];
  protected readonly labels = { clicked: t({ en: 'Clicked', ru: 'Нажато' }) };
  protected readonly clicked = signal<string | undefined>(undefined);
  protected readonly series = [{ data: this.data }];
}
