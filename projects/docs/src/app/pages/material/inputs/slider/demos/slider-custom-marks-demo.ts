import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-custom-marks-demo',
  imports: [MuiSlider],
  template: `
    <mui-slider
      aria-label="Restricted values"
      [value]="20"
      [step]="null"
      [marks]="marks"
      valueLabelDisplay="auto"
      [valueLabelFormat]="format"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderCustomMarksDemo {
  protected readonly t = t;
  protected readonly marks = [
    { value: 0, label: '0°C' },
    { value: 20, label: '20°C' },
    { value: 37, label: '37°C' },
    { value: 100, label: '100°C' },
  ];
  protected readonly format = (value: number): string => `${value}°C`;
}
