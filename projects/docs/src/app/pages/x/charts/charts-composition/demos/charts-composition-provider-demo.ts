import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiBarPlot,
  MuiChartsDataProvider,
  MuiChartsLegend,
  MuiChartsSurface,
  MuiChartsTooltip,
  MuiChartsWrapper,
  MuiChartsXAxis,
  MuiChartsYAxis,
} from 'ngx-mui-material/x-charts';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-composition-provider-demo',
  imports: [
    MuiChartsDataProvider,
    MuiChartsWrapper,
    MuiChartsLegend,
    MuiChartsSurface,
    MuiBarPlot,
    MuiChartsXAxis,
    MuiChartsYAxis,
    MuiChartsTooltip,
  ],
  template: `
    <mui-charts-data-provider [series]="series" [xAxis]="xAxis" [height]="300">
      <mui-charts-wrapper [legendPosition]="{ vertical: 'top', horizontal: 'end' }">
        <mui-charts-legend />
        <mui-charts-surface>
          <mui-bar-plot />
          <mui-charts-x-axis axisId="months" />
          <mui-charts-y-axis />
          <mui-charts-tooltip />
        </mui-charts-surface>
      </mui-charts-wrapper>
    </mui-charts-data-provider>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsCompositionProviderDemo {
  protected readonly xAxis = [{ id: 'months', scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = [
    { type: 'bar' as const, data: SALES, label: SALES_LABEL },
    { type: 'bar' as const, data: COSTS, label: COSTS_LABEL },
  ];
}
