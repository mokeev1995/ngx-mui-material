import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import Stepper, { type StepperProps } from '@mui/material/Stepper';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { createElement } from 'react';
import { STEPPER_COLLECTOR, STEPPER_CONNECTOR_COLLECTOR } from '../internal/stepper-collector';
import { MuiStep } from '../step/step';

/**
 * MUI `Stepper`. Its steps are `mui-step`s; a `mui-step-connector` in it replaces the default
 * connector (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-stepper/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-stepper',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(STEPPER_COLLECTOR), ɵprovideCollector(STEPPER_CONNECTOR_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStepper {
  /** MUI `activeStep` prop. */
  readonly activeStep = input<StepperProps['activeStep']>();
  /** MUI `alternativeLabel` prop. */
  readonly alternativeLabel = input<StepperProps['alternativeLabel']>();
  /** MUI `classes` prop. */
  readonly classes = input<StepperProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<StepperProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<StepperProps['component']>();
  /** MUI `connector` prop. */
  readonly connector = input<StepperProps['connector']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<StepperProps['elevation']>();
  /** MUI `nonLinear` prop. */
  readonly nonLinear = input<StepperProps['nonLinear']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<StepperProps['orientation']>();
  /** MUI `square` prop. */
  readonly square = input<StepperProps['square']>();
  /** MUI `sx` prop. */
  readonly sx = input<StepperProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<StepperProps['variant']>();

  private readonly collector = ɵinjectCollector(STEPPER_COLLECTOR);
  private readonly connectors = ɵinjectCollector(STEPPER_CONNECTOR_COLLECTOR);

  private readonly steps = contentChildren(MuiStep, { descendants: true });

  readonly react = injectReactComponent(Stepper, {
    props: () => {
      // A `mui-step-connector` in the stepper is its `connector`: MUI clones it for every step.
      const connector = this.connectors.children()[0];
      return {
        children: ɵrenderCollected(
          this.collector,
          this.steps().map((step) => step.child),
        ),
        ...(connector ? { connector: createElement(connector.component, connector.props()) } : {}),
      };
    },
  });
}
