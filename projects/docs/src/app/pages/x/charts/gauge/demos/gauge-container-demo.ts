import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import type { GaugeFormatterParams } from '@mui/x-charts';
import { MuiFormControlLabel, MuiSlider, MuiSwitch } from 'ngx-mui-material/material';
import {
  MuiGaugeContainer,
  MuiGaugeReferenceArc,
  MuiGaugeValueArc,
  MuiGaugeValueText,
} from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-gauge-container-demo',
  imports: [
    MuiFormControlLabel,
    MuiSlider,
    MuiSwitch,
    MuiGaugeContainer,
    MuiGaugeReferenceArc,
    MuiGaugeValueArc,
    MuiGaugeValueText,
  ],
  template: `
    <mui-slider [aria-label]="label" valueLabelDisplay="auto" [(value)]="value" />
    <div class="row">
      <mui-gauge-container
        [value]="current()"
        [startAngle]="-110"
        [endAngle]="110"
        [width]="200"
        [height]="200"
      >
        <mui-gauge-reference-arc />
        <mui-gauge-value-arc />
        @if (showText()) {
          <mui-gauge-value-text [text]="text" />
        }
      </mui-gauge-container>
    </div>
    <mui-form-control-label [label]="labels.text"
      ><mui-switch [(checked)]="showText"
    /></mui-form-control-label>
  `,
  styles: `
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
    .row > * {
      flex: 1 1 160px;
    }
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GaugeContainerDemo {
  protected readonly label = t({ en: 'Value', ru: 'Значение' });
  protected readonly labels = { text: t({ en: 'Show the text', ru: 'Показывать текст' }) };
  protected readonly value = signal<number | number[]>(40);
  protected readonly current = computed(() => this.value() as number);
  protected readonly showText = signal(true);
  protected readonly text = ({ value }: GaugeFormatterParams) => `${value} km/h`;
}
