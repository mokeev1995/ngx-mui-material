import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiStep, MuiStepLabel, MuiStepper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-stepper-linear-demo',
  imports: [MuiStepper, MuiStep, MuiStepLabel, MuiButton],
  template: `
    <mui-stepper [activeStep]="active()">
      @for (step of steps; track step.label.en; let i = $index) {
        <mui-step [completed]="i < active() && !skipped().has(i)">
          <mui-step-label
            [optional]="step.optional ? t({ en: 'Optional', ru: 'Необязательно' }) : undefined"
            >{{ t(step.label) }}</mui-step-label
          >
        </mui-step>
      }
    </mui-stepper>
    <div style="display: flex; gap: 0.5rem; margin-top: 1rem">
      <mui-button [disabled]="active() === 0" (click)="active.set(active() - 1)">{{
        t({ en: 'Back', ru: 'Назад' })
      }}</mui-button>
      @if (steps[active()]?.optional) {
        <mui-button (click)="skip()">{{ t({ en: 'Skip', ru: 'Пропустить' }) }}</mui-button>
      }
      <mui-button variant="contained" [disabled]="active() === steps.length" (click)="next()">{{
        active() === steps.length - 1
          ? t({ en: 'Finish', ru: 'Готово' })
          : t({ en: 'Next', ru: 'Далее' })
      }}</mui-button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperLinearDemo {
  protected readonly t = t;
  protected readonly active = signal(0);
  protected readonly skipped = signal(new Set<number>());
  protected readonly steps = [
    { label: { en: 'Select campaign settings', ru: 'Настройки кампании' }, optional: false },
    { label: { en: 'Create an ad group', ru: 'Группа объявлений' }, optional: true },
    { label: { en: 'Create an ad', ru: 'Объявление' }, optional: false },
  ];

  protected next(): void {
    this.active.update((a) => a + 1);
  }

  /** A skipped optional step is not shown as completed. */
  protected skip(): void {
    this.skipped.update((s) => new Set(s).add(this.active()));
    this.next();
  }
}
