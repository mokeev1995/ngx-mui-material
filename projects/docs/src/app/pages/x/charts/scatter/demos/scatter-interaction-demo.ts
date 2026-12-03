import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { MuiScatterChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { points } from '../../sample';

@Component({
  selector: 'docs-scatter-interaction-demo',
  imports: [MuiToggleButton, MuiToggleButtonGroup, MuiScatterChart],
  template: `
    <mui-toggle-button-group
      [exclusive]="true"
      [value]="mode()"
      (valueChange)="$event && mode.set($event)"
      [aria-label]="label"
    >
      <mui-toggle-button value="closest">{{ labels.closest }}</mui-toggle-button>
      <mui-toggle-button value="radius">hitAreaRadius = 20</mui-toggle-button>
      <mui-toggle-button value="item">hitAreaRadius = 'item'</mui-toggle-button>
    </mui-toggle-button-group>
    <mui-scatter-chart [series]="series" [hitAreaRadius]="radius()" [height]="300" />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScatterInteractionDemo {
  protected readonly label = t({ en: 'Pointer target', ru: 'Цель указателя' });
  protected readonly labels = { closest: t({ en: 'Closest point', ru: 'Ближайшая точка' }) };
  protected readonly mode = signal<'closest' | 'radius' | 'item'>('closest');
  protected readonly radius = computed(
    () => ({ closest: undefined, radius: 20, item: 'item' as const })[this.mode()],
  );
  protected readonly series = [
    { data: points(25, 3), label: t({ en: 'Measurements', ru: 'Замеры' }) },
  ];
}
