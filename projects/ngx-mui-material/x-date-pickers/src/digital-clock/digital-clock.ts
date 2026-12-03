import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { DigitalClock, type DigitalClockProps } from '@mui/x-date-pickers/DigitalClock';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `DigitalClock`.
 *
 * @see https://mui.com/x/react-date-pickers/DigitalClock/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-digital-clock',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiDigitalClock)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDigitalClock implements FormValueControl<DigitalClockProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<DigitalClockProps['ampm']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DigitalClockProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<DigitalClockProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DigitalClockProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DigitalClockProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<DigitalClockProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DigitalClockProps['disablePast']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<DigitalClockProps['maxTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<DigitalClockProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<DigitalClockProps['minutesStep']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<DigitalClockProps['openTo']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DigitalClockProps['readOnly']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DigitalClockProps['referenceDate']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<DigitalClockProps['shouldDisableTime']>();
  /** MUI `skipDisabled` prop. */
  readonly skipDisabled = input<DigitalClockProps['skipDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DigitalClockProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DigitalClockProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DigitalClockProps['sx']>();
  /** MUI `timeStep` prop. */
  readonly timeStep = input<DigitalClockProps['timeStep']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DigitalClockProps['timezone']>();
  /** MUI `views` prop. */
  readonly views = input<DigitalClockProps['views']>();
  /** MUI `focusedView`, two-way: `[(focusedView)]`. */
  readonly focusedView = model<DigitalClockProps['focusedView']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<DigitalClockProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DigitalClockProps['value']>();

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

  readonly react = injectReactComponent(DigitalClock, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
    },
    props: () => ({
      disabled: this.field.disabled(),
    }),
  });
}
