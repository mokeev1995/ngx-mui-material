import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { HighlightItemIdentifier } from '@mui/x-charts';
import { MuiPieChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pie-highlight-demo',
  imports: [MuiPieChart],
  template: `
    <mui-pie-chart [series]="series" [height]="240" [(highlightedItem)]="highlighted" />
    <p>{{ labels.highlighted }}: {{ highlighted()?.dataIndex ?? '—' }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PieHighlightDemo {
  protected readonly data = [
    { id: 'web', value: 45, label: t({ en: 'Web', ru: 'Сайт' }) },
    { id: 'mobile', value: 30, label: t({ en: 'Mobile', ru: 'Приложение' }) },
    { id: 'store', value: 15, label: t({ en: 'Store', ru: 'Магазин' }) },
    { id: 'phone', value: 10, label: t({ en: 'Phone', ru: 'Телефон' }) },
  ];
  protected readonly labels = {
    highlighted: t({ en: 'Highlighted index', ru: 'Выделенный индекс' }),
  };
  protected readonly highlighted = signal<HighlightItemIdentifier<'pie'> | null>(null);
  protected readonly series = [
    {
      data: this.data,
      highlightScope: { fade: 'global' as const, highlight: 'item' as const },
      highlighted: { additionalRadius: 6 },
      faded: { innerRadius: 30, additionalRadius: -20, color: 'gray' },
    },
  ];
}
