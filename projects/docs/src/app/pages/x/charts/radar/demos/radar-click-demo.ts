import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { MuiRadarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radar-click-demo',
  imports: [JsonPipe, MuiRadarChart],
  template: `
    <mui-radar-chart
      [radar]="radar"
      [series]="series"
      [height]="300"
      (markClick)="last.set({ output: 'markClick', value: $event })"
      (areaClick)="last.set({ output: 'areaClick', value: $event })"
      (axisClick)="last.set({ output: 'axisClick', value: $event?.axisValue })"
    />
    <pre>{{ last() | json }}</pre>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadarClickDemo {
  protected readonly radar = {
    max: 120,
    metrics: t({
      en: ['Math', 'Chinese', 'English', 'Geography', 'Physics', 'History'],
      ru: ['Математика', 'Китайский', 'Английский', 'География', 'Физика', 'История'],
    }),
  };
  protected readonly lisa = { label: 'Lisa', data: [120, 98, 86, 99, 85, 65] };
  protected readonly bart = { label: 'Bart', data: [65, 72, 110, 80, 98, 100] };
  protected readonly series = [
    { id: 'lisa', ...this.lisa },
    { id: 'bart', ...this.bart },
  ];
  protected readonly last = signal<{ output: string; value: unknown } | null>(null);
}
