import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import StepContent, { type StepContentProps } from '@mui/material/StepContent';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { STEP_CHILD, STEP_COLLECTOR } from '../internal/stepper-collector';

/**
 * MUI `StepContent`: the content of a step of a vertical `mui-stepper`, unfolded while the step is
 * active (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-step-content/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-step-content',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: STEP_CHILD, useExisting: MuiStepContent }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStepContent {
  /** MUI `classes` prop. */
  readonly classes = input<StepContentProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<StepContentProps['className']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<StepContentProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<StepContentProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<StepContentProps['sx']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<StepContentProps['transitionDuration']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(STEP_COLLECTOR, StepContent, {
    content: () => this.content(),
  });
}
