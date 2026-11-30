import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { MuiButton, MuiMobileStepper } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-stepper-mobile-demo',
  imports: [MuiMobileStepper, MuiButton, ReactSlot],
  template: `
    <mui-mobile-stepper
      variant="dots"
      position="static"
      [steps]="4"
      [activeStep]="active()"
      [sx]="{ maxWidth: 400, flexGrow: 1 }"
    >
      <ng-template reactSlot="nextButton">
        <mui-button size="small" [disabled]="active() === 3" (click)="active.set(active() + 1)">{{
          t({ en: 'Next', ru: 'Далее' })
        }}</mui-button>
      </ng-template>
      <ng-template reactSlot="backButton">
        <mui-button size="small" [disabled]="active() === 0" (click)="active.set(active() - 1)">{{
          t({ en: 'Back', ru: 'Назад' })
        }}</mui-button>
      </ng-template>
    </mui-mobile-stepper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperMobileDemo {
  protected readonly t = t;
  protected readonly active = signal(0);
}
