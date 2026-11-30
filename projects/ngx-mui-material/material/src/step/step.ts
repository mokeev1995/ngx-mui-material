import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import Step, { type StepProps } from '@mui/material/Step';
import {
  MUI_DOM_ATTRIBUTES,
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { STEP_CHILD, STEP_COLLECTOR, STEPPER_COLLECTOR } from '../internal/stepper-collector';

/**
 * MUI `Step`: one step of a `mui-stepper`. Put its `mui-step-label`, `mui-step-button` and
 * `mui-step-content` inside; anything else placed directly in the step is not rendered (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-step/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-step',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(STEP_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStep {
  /** MUI `active` prop. */
  readonly active = input<StepProps['active']>();
  /** MUI `classes` prop. */
  readonly classes = input<StepProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<StepProps['className']>();
  /** MUI `completed` prop. */
  readonly completed = input<StepProps['completed']>();
  /** MUI `component` prop. */
  readonly component = input<StepProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<StepProps['disabled']>();
  /** MUI `expanded` prop. */
  readonly expanded = input<StepProps['expanded']>();
  /** MUI `index` prop. */
  readonly index = input<StepProps['index']>();
  /** MUI `last` prop. */
  readonly last = input<StepProps['last']>();
  /** MUI `sx` prop. */
  readonly sx = input<StepProps['sx']>();

  private readonly collector = ɵinjectCollector(STEP_COLLECTOR);

  private readonly parts = contentChildren(STEP_CHILD, { descendants: true });

  readonly child = ɵcollectableChild(STEPPER_COLLECTOR, Step, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.parts().map((part) => part.child),
      ),
    }),
  });
}
