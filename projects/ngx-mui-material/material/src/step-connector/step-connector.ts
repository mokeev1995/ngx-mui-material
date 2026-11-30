import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import StepConnector, { type StepConnectorProps } from '@mui/material/StepConnector';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { STEPPER_CONNECTOR_COLLECTOR } from '../internal/stepper-collector';

/**
 * MUI `StepConnector`. In a `mui-stepper` it is the stepper's connector (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-step-connector/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-step-connector',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStepConnector {
  /** MUI `classes` prop. */
  readonly classes = input<StepConnectorProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<StepConnectorProps['className']>();
  /** MUI `sx` prop. */
  readonly sx = input<StepConnectorProps['sx']>();

  readonly child = ɵcollectableChild(STEPPER_CONNECTOR_COLLECTOR, StepConnector);
}
