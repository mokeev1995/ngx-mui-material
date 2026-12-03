import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { MuiRadarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radar-series-demo',
  imports: [MuiFormControlLabel, MuiSwitch, MuiRadarChart],
  template: `
    <div class="controls">
      <mui-form-control-label label="fillArea"
        ><mui-switch [(checked)]="fill"
      /></mui-form-control-label>
      <mui-form-control-label label="hideMark"
        ><mui-switch [(checked)]="hideMark"
      /></mui-form-control-label>
    </div>
    <mui-radar-chart [radar]="radar" [series]="series()" [height]="300" />
  `,
  styles: `
    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
    }
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadarSeriesDemo {
  protected readonly radar = {
    max: 120,
    metrics: t({
      en: ['Math', 'Chinese', 'English', 'Geography', 'Physics', 'History'],
      ru: ['Математика', 'Китайский', 'Английский', 'География', 'Физика', 'История'],
    }),
  };
  protected readonly lisa = { label: 'Lisa', data: [120, 98, 86, 99, 85, 65] };
  protected readonly bart = { label: 'Bart', data: [65, 72, 110, 80, 98, 100] };
  protected readonly fill = signal(true);
  protected readonly hideMark = signal(false);
  protected readonly series = computed(() =>
    [this.lisa, this.bart].map((s) => ({ ...s, fillArea: this.fill(), hideMark: this.hideMark() })),
  );
}
