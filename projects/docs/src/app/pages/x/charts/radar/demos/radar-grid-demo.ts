import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiFormControlLabel,
  MuiSwitch,
  MuiToggleButton,
  MuiToggleButtonGroup,
} from 'ngx-mui-material/material';
import { MuiRadarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radar-grid-demo',
  imports: [MuiFormControlLabel, MuiSwitch, MuiToggleButton, MuiToggleButtonGroup, MuiRadarChart],
  template: `
    <div class="controls">
      <mui-toggle-button-group
        [exclusive]="true"
        [value]="shape()"
        (valueChange)="$event && shape.set($event)"
        aria-label="shape"
      >
        <mui-toggle-button value="sharp">sharp</mui-toggle-button>
        <mui-toggle-button value="circular">circular</mui-toggle-button>
      </mui-toggle-button-group>
      <mui-form-control-label [label]="labels.stripes"
        ><mui-switch [(checked)]="stripes"
      /></mui-form-control-label>
    </div>
    <mui-radar-chart
      [radar]="radar"
      [series]="[lisa]"
      [shape]="shape()"
      [divisions]="10"
      [stripeColor]="stripes() ? undefined : null"
      [height]="300"
    />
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
export class RadarGridDemo {
  protected readonly radar = {
    max: 120,
    metrics: t({
      en: ['Math', 'Chinese', 'English', 'Geography', 'Physics', 'History'],
      ru: ['Математика', 'Китайский', 'Английский', 'География', 'Физика', 'История'],
    }),
  };
  protected readonly lisa = { label: 'Lisa', data: [120, 98, 86, 99, 85, 65] };
  protected readonly bart = { label: 'Bart', data: [65, 72, 110, 80, 98, 100] };
  protected readonly labels = { stripes: t({ en: 'Stripes', ru: 'Полосы' }) };
  protected readonly shape = signal<'sharp' | 'circular'>('circular');
  protected readonly stripes = signal(true);
}
