import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import {
  MultiSectionDigitalClock,
  type MultiSectionDigitalClockProps,
} from '@mui/x-date-pickers/MultiSectionDigitalClock';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `MultiSectionDigitalClock`.
 *
 * @see https://mui.com/x/react-date-pickers/MultiSectionDigitalClock/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-multi-section-digital-clock',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiMultiSectionDigitalClock)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMultiSectionDigitalClock implements FormValueControl<
  MultiSectionDigitalClockProps['value']
> {
  /** MUI `ampm` prop. */
  readonly ampm = input<MultiSectionDigitalClockProps['ampm']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<MultiSectionDigitalClockProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<MultiSectionDigitalClockProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<MultiSectionDigitalClockProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<MultiSectionDigitalClockProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<MultiSectionDigitalClockProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<MultiSectionDigitalClockProps['disablePast']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<MultiSectionDigitalClockProps['maxTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<MultiSectionDigitalClockProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<MultiSectionDigitalClockProps['minutesStep']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<MultiSectionDigitalClockProps['openTo']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<MultiSectionDigitalClockProps['readOnly']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<MultiSectionDigitalClockProps['referenceDate']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<MultiSectionDigitalClockProps['shouldDisableTime']>();
  /** MUI `skipDisabled` prop. */
  readonly skipDisabled = input<MultiSectionDigitalClockProps['skipDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<MultiSectionDigitalClockProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<MultiSectionDigitalClockProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<MultiSectionDigitalClockProps['sx']>();
  /** MUI `timeSteps` prop. */
  readonly timeSteps = input<MultiSectionDigitalClockProps['timeSteps']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<MultiSectionDigitalClockProps['timezone']>();
  /** MUI `views` prop. */
  readonly views = input<MultiSectionDigitalClockProps['views']>();
  /** MUI `focusedView`, two-way: `[(focusedView)]`. */
  readonly focusedView = model<MultiSectionDigitalClockProps['focusedView']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<MultiSectionDigitalClockProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<MultiSectionDigitalClockProps['value']>();

  // Signal Forms contract (set by [formField]; PLAN §1.6)
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly readonly = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly required = input(false);
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);

  readonly react = injectReactComponent(MultiSectionDigitalClock, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
    },
    props: () => ({
      disabled: this.field.disabled(),
    }),
  });
}
