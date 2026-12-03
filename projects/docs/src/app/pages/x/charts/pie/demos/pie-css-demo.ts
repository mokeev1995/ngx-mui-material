import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiPieChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-pie-css-demo',
  imports: [MuiPieChart],
  template: ` <mui-pie-chart [series]="series" [sx]="sx" [height]="240" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PieCssDemo {
  protected readonly data = [
    { id: 'web', value: 45, label: t({ en: 'Web', ru: 'Сайт' }) },
    { id: 'mobile', value: 30, label: t({ en: 'Mobile', ru: 'Приложение' }) },
    { id: 'store', value: 15, label: t({ en: 'Store', ru: 'Магазин' }) },
    { id: 'phone', value: 10, label: t({ en: 'Phone', ru: 'Телефон' }) },
  ];
  protected readonly series = [{ data: this.data, arcLabel: 'value' as const, innerRadius: 30 }];
  // Class names of the parts: MuiPieChart-arc, MuiPieChart-arcLabel …
  protected readonly sx = {
    '& .MuiPieChart-arcLabel': { fill: 'white', fontWeight: 'bold' },
    '& .MuiPieChart-arc': { stroke: 'none' },
  };
}
