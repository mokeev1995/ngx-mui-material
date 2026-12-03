import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import {
  MuiBarPlot,
  MuiChartsContainer,
  MuiChartsGrid,
  MuiChartsXAxis,
  MuiChartsYAxis,
} from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-composition-container-demo',
  imports: [
    MuiFormControlLabel,
    MuiSwitch,
    MuiChartsContainer,
    MuiBarPlot,
    MuiChartsGrid,
    MuiChartsXAxis,
    MuiChartsYAxis,
  ],
  template: `
    <mui-form-control-label [label]="labels.grid"
      ><mui-switch [(checked)]="grid"
    /></mui-form-control-label>
    <mui-charts-container [series]="series" [xAxis]="xAxis" [height]="280">
      @if (grid()) {
        <mui-charts-grid [horizontal]="true" />
      }
      <mui-bar-plot />
      <mui-charts-x-axis axisId="months" />
      <mui-charts-y-axis />
    </mui-charts-container>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsCompositionContainerDemo {
  protected readonly labels = { grid: t({ en: 'Grid', ru: 'Сетка' }) };
  protected readonly grid = signal(true);
  protected readonly xAxis = [{ id: 'months', scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = [
    { type: 'bar' as const, data: SALES, label: SALES_LABEL },
    { type: 'bar' as const, data: COSTS, label: COSTS_LABEL },
  ];
}
