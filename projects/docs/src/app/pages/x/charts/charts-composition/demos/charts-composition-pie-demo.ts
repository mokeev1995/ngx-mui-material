import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiChartsContainer, MuiPiePlot } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-charts-composition-pie-demo',
  imports: [MuiChartsContainer, MuiPiePlot],
  template: `
    <mui-charts-container [series]="series" [height]="240">
      <mui-pie-plot />
    </mui-charts-container>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsCompositionPieDemo {
  protected readonly series = [
    {
      type: 'pie' as const,
      innerRadius: 40,
      data: [
        { id: 'web', value: 45, label: t({ en: 'Web', ru: 'Сайт' }) },
        { id: 'mobile', value: 30, label: t({ en: 'Mobile', ru: 'Приложение' }) },
        { id: 'store', value: 25, label: t({ en: 'Store', ru: 'Магазин' }) },
      ],
    },
  ];
}
