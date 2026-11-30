import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import MobileStepper, { type MobileStepperProps } from '@mui/material/MobileStepper';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `MobileStepper`: a compact stepper (dots, text or progress). `nextButton` and `backButton` take a
 * string or `<ng-template reactSlot="nextButton">`.
 *
 * @see https://mui.com/material-ui/react-mobile-stepper/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-mobile-stepper',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMobileStepper {
  /** MUI `activeStep` prop. */
  readonly activeStep = input<MobileStepperProps['activeStep']>();
  /** MUI `backButton` prop. */
  readonly backButton = input<MobileStepperProps['backButton']>();
  /** MUI `classes` prop. */
  readonly classes = input<MobileStepperProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<MobileStepperProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<MobileStepperProps['component']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<MobileStepperProps['elevation']>();
  /** MUI `nextButton` prop. */
  readonly nextButton = input<MobileStepperProps['nextButton']>();
  /** MUI `position` prop. */
  readonly position = input<MobileStepperProps['position']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<MobileStepperProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<MobileStepperProps['slots']>();
  /** MUI `square` prop. */
  readonly square = input<MobileStepperProps['square']>();
  /** MUI `steps` prop. */
  readonly steps = input<MobileStepperProps['steps']>();
  /** MUI `sx` prop. */
  readonly sx = input<MobileStepperProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<MobileStepperProps['variant']>();

  readonly react = injectReactComponent(MobileStepper);
}
