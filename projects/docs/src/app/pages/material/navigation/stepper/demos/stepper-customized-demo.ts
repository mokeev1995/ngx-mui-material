import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiStep, MuiStepConnector, MuiStepLabel, MuiStepper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-stepper-customized-demo',
  imports: [MuiStepper, MuiStep, MuiStepLabel, MuiStepConnector],
  template: `
    <mui-stepper [activeStep]="1" [alternativeLabel]="true">
      <mui-step-connector
        [sx]="{
          '& .MuiStepConnector-line': { borderTopWidth: 4, borderRadius: 1, borderColor: 'teal' },
        }"
      />
      @for (label of steps; track label.en) {
        <mui-step>
          <mui-step-label>{{ t(label) }}</mui-step-label>
        </mui-step>
      }
    </mui-stepper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperCustomizedDemo {
  protected readonly t = t;
  protected readonly steps = [
    { en: 'Select campaign settings', ru: 'Настройки кампании' },
    { en: 'Create an ad group', ru: 'Группа объявлений' },
    { en: 'Create an ad', ru: 'Объявление' },
  ];
}
