import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-charts-guides-legend-demo',
  imports: [MuiBarChart, MuiFormControlLabel, MuiSwitch],
  template: `<mui-form-control-label [label]="label"
      ><mui-switch [(checked)]="hidden"
    /></mui-form-control-label>
    <mui-bar-chart
      [xAxis]="xAxis"
      [series]="series"
      [hideLegend]="hidden()"
      [slotProps]="slotProps"
      [height]="280"
    />`,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsGuidesLegendDemo {
  protected readonly label = t({ en: 'Hide the legend', ru: 'Скрыть легенду' });
  protected readonly hidden = signal(false);
  protected readonly xAxis = [{ scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = [
    { data: SALES, label: SALES_LABEL },
    { data: COSTS, label: COSTS_LABEL },
  ];
  protected readonly slotProps = {
    legend: { position: { vertical: 'bottom' as const, horizontal: 'center' as const } },
  };
}
