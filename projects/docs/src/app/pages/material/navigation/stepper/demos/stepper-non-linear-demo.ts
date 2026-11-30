import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiStep, MuiStepButton, MuiStepper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-stepper-non-linear-demo',
  imports: [MuiStepper, MuiStep, MuiStepButton],
  template: `
    <mui-stepper [nonLinear]="true" [activeStep]="active()">
      @for (label of steps; track label.en; let i = $index) {
        <mui-step [completed]="done().includes(i)">
          <mui-step-button color="inherit" (click)="select(i)">{{ t(label) }}</mui-step-button>
        </mui-step>
      }
    </mui-stepper>
    <p>{{ t({ en: 'Completed steps', ru: 'Завершённые шаги' }) }}: {{ done().length }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperNonLinearDemo {
  protected readonly t = t;
  protected readonly active = signal(0);
  protected readonly done = signal<number[]>([]);
  protected readonly steps = [
    { en: 'Select campaign settings', ru: 'Настройки кампании' },
    { en: 'Create an ad group', ru: 'Группа объявлений' },
    { en: 'Create an ad', ru: 'Объявление' },
  ];

  /** Opening a step marks the one left as completed: a step may be done in any order. */
  protected select(index: number): void {
    const from = this.active();
    if (from !== index && !this.done().includes(from)) this.done.update((d) => [...d, from]);
    this.active.set(index);
  }
}
