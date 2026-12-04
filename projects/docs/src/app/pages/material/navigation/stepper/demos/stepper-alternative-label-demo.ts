import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiStep, MuiStepLabel, MuiStepper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-stepper-alternative-label-demo',
  imports: [MuiStepper, MuiStep, MuiStepLabel],
  template: `
    <mui-stepper [activeStep]="1" [alternativeLabel]="true">
      @for (label of steps; track label.en) {
        <mui-step>
          <mui-step-label>{{ t(label) }}</mui-step-label>
        </mui-step>
      }
    </mui-stepper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperAlternativeLabelDemo {
  protected readonly t = t;
  protected readonly steps = [
    { en: 'Select campaign settings', ru: 'Настройки кампании' },
    { en: 'Create an ad group', ru: 'Группа объявлений' },
    { en: 'Create an ad', ru: 'Объявление' },
  ];
}
