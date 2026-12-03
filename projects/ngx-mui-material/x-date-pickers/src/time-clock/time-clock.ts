import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { TimeClock, type TimeClockProps } from '@mui/x-date-pickers/TimeClock';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TimeClock`.
 *
 * @see https://mui.com/x/react-date-pickers/TimeClock/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-time-clock',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiTimeClock)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimeClock implements FormValueControl<TimeClockProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<TimeClockProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<TimeClockProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<TimeClockProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<TimeClockProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimeClockProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<TimeClockProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<TimeClockProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<TimeClockProps['disablePast']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<TimeClockProps['maxTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<TimeClockProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<TimeClockProps['minutesStep']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<TimeClockProps['openTo']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<TimeClockProps['readOnly']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<TimeClockProps['referenceDate']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<TimeClockProps['shouldDisableTime']>();
  /** MUI `showViewSwitcher` prop. */
  readonly showViewSwitcher = input<TimeClockProps['showViewSwitcher']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TimeClockProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TimeClockProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimeClockProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<TimeClockProps['timezone']>();
  /** MUI `views` prop. */
  readonly views = input<TimeClockProps['views']>();
  /** MUI `focusedView`, two-way: `[(focusedView)]`. */
  readonly focusedView = model<TimeClockProps['focusedView']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<TimeClockProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<TimeClockProps['value']>();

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

  readonly react = injectReactComponent(TimeClock, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
    },
    props: () => ({
      disabled: this.field.disabled(),
    }),
  });
}
