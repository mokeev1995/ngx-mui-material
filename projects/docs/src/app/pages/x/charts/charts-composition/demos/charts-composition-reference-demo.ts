import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiBarPlot,
  MuiChartsAxisHighlight,
  MuiChartsContainer,
  MuiChartsReferenceLine,
  MuiChartsXAxis,
  MuiChartsYAxis,
} from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-composition-reference-demo',
  imports: [
    MuiChartsContainer,
    MuiBarPlot,
    MuiChartsXAxis,
    MuiChartsYAxis,
    MuiChartsReferenceLine,
    MuiChartsAxisHighlight,
  ],
  template: `
    <mui-charts-container [series]="series" [xAxis]="xAxis" [height]="280">
      <mui-bar-plot />
      <mui-charts-x-axis axisId="months" />
      <mui-charts-y-axis />
      <mui-charts-reference-line
        [y]="55"
        [label]="target"
        [lineStyle]="{ strokeDasharray: '6 4' }"
      />
      <mui-charts-reference-line x="Apr" [label]="release" />
      <mui-charts-axis-highlight x="band" />
    </mui-charts-container>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsCompositionReferenceDemo {
  protected readonly target = t({ en: 'Target', ru: 'План' });
  protected readonly release = t({ en: 'Release', ru: 'Релиз' });
  protected readonly xAxis = [{ id: 'months', scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = [{ type: 'bar' as const, data: SALES, label: SALES_LABEL }];
}
