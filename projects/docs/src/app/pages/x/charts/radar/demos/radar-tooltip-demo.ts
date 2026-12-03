import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { MuiRadarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radar-tooltip-demo',
  imports: [MuiToggleButton, MuiToggleButtonGroup, MuiRadarChart],
  template: `
    <mui-toggle-button-group
      [exclusive]="true"
      [value]="trigger()"
      (valueChange)="$event && trigger.set($event)"
      aria-label="trigger"
    >
      <mui-toggle-button value="axis">axis</mui-toggle-button>
      <mui-toggle-button value="item">item</mui-toggle-button>
      <mui-toggle-button value="none">none</mui-toggle-button>
    </mui-toggle-button-group>
    <mui-radar-chart
      [radar]="radar"
      [series]="[lisa, bart]"
      [slotProps]="{ tooltip: { trigger: trigger() } }"
      [height]="300"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadarTooltipDemo {
  protected readonly radar = {
    max: 120,
    metrics: t({
      en: ['Math', 'Chinese', 'English', 'Geography', 'Physics', 'History'],
      ru: ['Математика', 'Китайский', 'Английский', 'География', 'Физика', 'История'],
    }),
  };
  protected readonly lisa = { label: 'Lisa', data: [120, 98, 86, 99, 85, 65] };
  protected readonly bart = { label: 'Bart', data: [65, 72, 110, 80, 98, 100] };
  protected readonly trigger = signal<'axis' | 'item' | 'none'>('axis');
}
