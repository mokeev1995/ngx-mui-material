import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import type { ScatterItemIdentifier } from '@mui/x-charts';
import { MuiScatterChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { points } from '../../sample';

@Component({
  selector: 'docs-scatter-click-demo',
  imports: [JsonPipe, MuiScatterChart],
  template: `
    <mui-scatter-chart [series]="series" [height]="300" (itemClick)="clicked.set($event)" />
    <pre>(itemClick): {{ clicked() | json }}</pre>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScatterClickDemo {
  protected readonly series = [
    { id: 'measurements', data: points(25, 4), label: t({ en: 'Measurements', ru: 'Замеры' }) },
  ];
  protected readonly clicked = signal<ScatterItemIdentifier | null>(null);
}
