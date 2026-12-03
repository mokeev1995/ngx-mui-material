import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiAreaPlot,
  MuiChartsAxisHighlight,
  MuiChartsContainer,
  MuiChartsTooltip,
  MuiChartsXAxis,
  MuiChartsYAxis,
  MuiLinePlot,
  MuiMarkPlot,
} from 'ngx-mui-material/x-charts';
import { MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-composition-lines-demo',
  imports: [
    MuiChartsContainer,
    MuiAreaPlot,
    MuiLinePlot,
    MuiMarkPlot,
    MuiChartsXAxis,
    MuiChartsYAxis,
    MuiChartsAxisHighlight,
    MuiChartsTooltip,
  ],
  template: `
    <mui-charts-container [series]="series" [xAxis]="xAxis" [height]="280">
      <mui-area-plot />
      <mui-line-plot />
      <mui-mark-plot />
      <mui-charts-x-axis axisId="months" />
      <mui-charts-y-axis />
      <mui-charts-axis-highlight x="line" />
      <mui-charts-tooltip trigger="axis" />
    </mui-charts-container>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsCompositionLinesDemo {
  protected readonly xAxis = [{ id: 'months', scaleType: 'point' as const, data: MONTHS }];
  protected readonly series = [
    { type: 'line' as const, data: SALES, label: SALES_LABEL, area: true, showMark: true },
  ];
}
