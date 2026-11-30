import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiStep, MuiStepLabel, MuiStepper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-stepper-basic-demo',
  imports: [MuiStepper, MuiStep, MuiStepLabel, MuiButton],
  template: `
    <mui-stepper [activeStep]="active()">
      @for (label of steps; track label.en) {
        <mui-step>
          <mui-step-label>{{ t(label) }}</mui-step-label>
        </mui-step>
      }
    </mui-stepper>
    <div style="display: flex; gap: 0.5rem; margin-top: 1rem">
      <mui-button [disabled]="active() === 0" (click)="active.set(active() - 1)">{{
        t({ en: 'Back', ru: 'Назад' })
      }}</mui-button>
      <mui-button
        variant="contained"
        [disabled]="active() === steps.length"
        (click)="active.set(active() + 1)"
        >{{
          active() === steps.length - 1
            ? t({ en: 'Finish', ru: 'Готово' })
            : t({ en: 'Next', ru: 'Далее' })
        }}</mui-button
      >
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperBasicDemo {
  protected readonly t = t;
  protected readonly active = signal(1);
  protected readonly steps = [
    { en: 'Select campaign settings', ru: 'Выберите настройки кампании' },
    { en: 'Create an ad group', ru: 'Создайте группу объявлений' },
    { en: 'Create an ad', ru: 'Создайте объявление' },
  ];
}
