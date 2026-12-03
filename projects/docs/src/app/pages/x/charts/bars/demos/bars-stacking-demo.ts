import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import type { StackOffsetType } from '@mui/x-charts';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { COSTS, COSTS_LABEL, MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-bars-stacking-demo',
  imports: [MuiToggleButton, MuiToggleButtonGroup, MuiBarChart],
  template: `
    <mui-toggle-button-group
      [exclusive]="true"
      [value]="offset()"
      (valueChange)="$event && offset.set($event)"
      [aria-label]="label"
    >
      <mui-toggle-button value="none">none</mui-toggle-button>
      <mui-toggle-button value="expand">expand</mui-toggle-button>
      <mui-toggle-button value="diverging">diverging</mui-toggle-button>
    </mui-toggle-button-group>
    <mui-bar-chart [xAxis]="xAxis" [series]="series()" [height]="300" />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarsStackingDemo {
  protected readonly label = t({ en: 'Stack offset', ru: 'Смещение стопки' });
  protected readonly offset = signal<StackOffsetType>('none');
  protected readonly xAxis = [{ scaleType: 'band' as const, data: MONTHS }];
  protected readonly series = computed(() => [
    { data: SALES, label: SALES_LABEL, stack: 'total', stackOffset: this.offset() },
    { data: COSTS, label: COSTS_LABEL, stack: 'total' },
    {
      data: [12, -8, 15, -5, 20, 9],
      label: t({ en: 'Balance', ru: 'Сальдо' }),
      stack: 'total',
    },
  ]);
}
