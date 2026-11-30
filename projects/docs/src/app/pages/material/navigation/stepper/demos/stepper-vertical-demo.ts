import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiButton,
  MuiStep,
  MuiStepContent,
  MuiStepLabel,
  MuiStepper,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-stepper-vertical-demo',
  imports: [MuiStepper, MuiStep, MuiStepLabel, MuiStepContent, MuiButton],
  template: `
    <mui-stepper orientation="vertical" [activeStep]="active()">
      @for (step of steps; track step.label.en; let i = $index) {
        <mui-step>
          <mui-step-label>{{ t(step.label) }}</mui-step-label>
          <mui-step-content>
            <p>{{ t(step.text) }}</p>
            <mui-button variant="contained" size="small" (click)="active.set(i + 1)">{{
              t({ en: 'Continue', ru: 'Продолжить' })
            }}</mui-button>
            <mui-button size="small" [disabled]="i === 0" (click)="active.set(i - 1)">{{
              t({ en: 'Back', ru: 'Назад' })
            }}</mui-button>
          </mui-step-content>
        </mui-step>
      }
    </mui-stepper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperVerticalDemo {
  protected readonly t = t;
  protected readonly active = signal(0);
  protected readonly steps = [
    {
      label: { en: 'Select campaign settings', ru: 'Выберите настройки кампании' },
      text: { en: 'Pick the audience and the budget.', ru: 'Выберите аудиторию и бюджет.' },
    },
    {
      label: { en: 'Create an ad group', ru: 'Создайте группу объявлений' },
      text: { en: 'Group ads that share a goal.', ru: 'Объедините объявления с общей целью.' },
    },
    {
      label: { en: 'Create an ad', ru: 'Создайте объявление' },
      text: { en: 'Write the text and add a picture.', ru: 'Напишите текст и добавьте картинку.' },
    },
  ];
}
