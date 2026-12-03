import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import type { CurveType } from '@mui/x-charts';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { MuiLineChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { MONTHS, SALES, SALES_LABEL } from '../../sample';

@Component({
  selector: 'docs-lines-styling-demo',
  imports: [MuiToggleButton, MuiToggleButtonGroup, MuiLineChart],
  template: `
    <mui-toggle-button-group
      [exclusive]="true"
      [value]="curve()"
      (valueChange)="$event && curve.set($event)"
      [aria-label]="label"
    >
      @for (option of curves; track option) {
        <mui-toggle-button [value]="option">{{ option }}</mui-toggle-button>
      }
    </mui-toggle-button-group>
    <mui-line-chart
      [xAxis]="xAxis"
      [series]="series()"
      [grid]="{ horizontal: true, vertical: true }"
      [height]="300"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinesStylingDemo {
  protected readonly label = t({ en: 'Interpolation', ru: 'Интерполяция' });
  protected readonly curves: readonly CurveType[] = ['linear', 'monotoneX', 'natural', 'step'];
  protected readonly curve = signal<CurveType>('monotoneX');
  protected readonly xAxis = [{ scaleType: 'point' as const, data: MONTHS }];
  protected readonly series = computed(() => [
    { data: SALES, label: SALES_LABEL, curve: this.curve(), area: true, baseline: 'min' as const },
  ]);
}
