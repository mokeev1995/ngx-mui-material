import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiStep, MuiStepLabel, MuiStepper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-stepper-error-demo',
  imports: [MuiStepper, MuiStep, MuiStepLabel],
  template: `
    <mui-stepper [activeStep]="1">
      <mui-step>
        <mui-step-label>{{
          t({ en: 'Select campaign settings', ru: 'Настройки кампании' })
        }}</mui-step-label>
      </mui-step>
      <mui-step>
        <mui-step-label
          [error]="true"
          [optional]="t({ en: 'Alert message', ru: 'Сообщение об ошибке' })"
          >{{ t({ en: 'Create an ad group', ru: 'Группа объявлений' }) }}</mui-step-label
        >
      </mui-step>
      <mui-step>
        <mui-step-label>{{ t({ en: 'Create an ad', ru: 'Объявление' }) }}</mui-step-label>
      </mui-step>
    </mui-stepper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperErrorDemo {
  protected readonly t = t;
}
