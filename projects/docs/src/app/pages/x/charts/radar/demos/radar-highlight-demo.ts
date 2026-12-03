import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { HighlightItemIdentifier } from '@mui/x-charts';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { MuiRadarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radar-highlight-demo',
  imports: [MuiToggleButton, MuiToggleButtonGroup, MuiRadarChart],
  template: `
    <mui-toggle-button-group
      [exclusive]="true"
      [value]="highlight()"
      (valueChange)="$event && highlight.set($event)"
      aria-label="highlight"
    >
      <mui-toggle-button value="axis">axis</mui-toggle-button>
      <mui-toggle-button value="series">series</mui-toggle-button>
      <mui-toggle-button value="none">none</mui-toggle-button>
    </mui-toggle-button-group>
    <mui-radar-chart
      [radar]="radar"
      [series]="series"
      [highlight]="highlight()"
      [(highlightedItem)]="highlighted"
      [height]="300"
    />
    <p>{{ labels.highlighted }}: {{ highlighted()?.seriesId ?? '—' }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadarHighlightDemo {
  protected readonly radar = {
    max: 120,
    metrics: t({
      en: ['Math', 'Chinese', 'English', 'Geography', 'Physics', 'History'],
      ru: ['Математика', 'Китайский', 'Английский', 'География', 'Физика', 'История'],
    }),
  };
  protected readonly lisa = { label: 'Lisa', data: [120, 98, 86, 99, 85, 65] };
  protected readonly bart = { label: 'Bart', data: [65, 72, 110, 80, 98, 100] };
  protected readonly labels = {
    highlighted: t({ en: 'Highlighted series', ru: 'Выделенный ряд' }),
  };
  protected readonly highlight = signal<'axis' | 'series' | 'none'>('series');
  protected readonly highlighted = signal<HighlightItemIdentifier<'radar'> | null>(null);
  protected readonly series = [
    { id: 'lisa', ...this.lisa },
    { id: 'bart', ...this.bart },
  ];
}
