import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import StepLabel, { type StepLabelProps } from '@mui/material/StepLabel';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { STEP_CHILD, STEP_COLLECTOR } from '../internal/stepper-collector';

/**
 * MUI `StepLabel`: the label of a `mui-step` (ADR 0004). Its text is the projected content; `optional`
 * is a string; `error` marks the step.
 *
 * @see https://mui.com/material-ui/react-step-label/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-step-label',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: STEP_CHILD, useExisting: MuiStepLabel }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStepLabel {
  /** MUI `classes` prop. */
  readonly classes = input<StepLabelProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<StepLabelProps['className']>();
  /** MUI `error` prop. */
  readonly error = input<StepLabelProps['error']>();
  /** MUI `icon` prop. */
  readonly icon = input<StepLabelProps['icon']>();
  /** MUI `optional` prop. */
  readonly optional = input<StepLabelProps['optional']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<StepLabelProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<StepLabelProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<StepLabelProps['sx']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(STEP_COLLECTOR, StepLabel, {
    content: () => this.content(),
  });
}
