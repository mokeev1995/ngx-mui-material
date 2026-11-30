import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  input,
  output,
  viewChild,
} from '@angular/core';
import StepButton, { type StepButtonProps } from '@mui/material/StepButton';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { STEP_CHILD, STEP_COLLECTOR } from '../internal/stepper-collector';

/**
 * MUI `StepButton`: a clickable step inside a `mui-step` (ADR 0004). Its text is the projected content;
 * `icon` and `optional` take a string. A stepper holding one is a tab list.
 *
 * @see https://mui.com/material-ui/react-step-button/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-step-button',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: STEP_CHILD, useExisting: MuiStepButton }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStepButton {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<StepButtonProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<StepButtonProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<StepButtonProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<StepButtonProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<StepButtonProps['disabled']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<StepButtonProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<StepButtonProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<StepButtonProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<StepButtonProps['focusVisibleClassName']>();
  /** MUI `icon` prop. */
  readonly icon = input<StepButtonProps['icon']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<StepButtonProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<StepButtonProps['nativeButton']>();
  /** MUI `optional` prop. */
  readonly optional = input<StepButtonProps['optional']>();
  /** MUI `sx` prop. */
  readonly sx = input<StepButtonProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<StepButtonProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<StepButtonProps['type']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<StepButtonProps['onFocusVisible']>>[0]>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(STEP_COLLECTOR, StepButton, {
    content: () => this.content(),
  });
}
