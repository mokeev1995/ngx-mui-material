import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
  type InputSignal,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { MonthCalendar, type MonthCalendarProps } from '@mui/x-date-pickers/MonthCalendar';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `MonthCalendar`.
 *
 * @see https://mui.com/x/react-date-pickers/date-calendar/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-month-calendar',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiMonthCalendar)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMonthCalendar implements FormValueControl<MonthCalendarProps['value']> {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<MonthCalendarProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes: InputSignal<MonthCalendarProps['classes']> =
    input<MonthCalendarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<MonthCalendarProps['className']>();
  /** MUI `currentMonth` prop. */
  readonly currentMonth = input<MonthCalendarProps['currentMonth']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<MonthCalendarProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<MonthCalendarProps['disableHighlightToday']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<MonthCalendarProps['disablePast']>();
  /** MUI `gridLabelId` prop. */
  readonly gridLabelId = input<MonthCalendarProps['gridLabelId']>();
  /** MUI `hasFocus` prop. */
  readonly hasFocus = input<MonthCalendarProps['hasFocus']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<MonthCalendarProps['maxDate']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<MonthCalendarProps['minDate']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<MonthCalendarProps['monthsPerRow']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<MonthCalendarProps['readOnly']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<MonthCalendarProps['referenceDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<MonthCalendarProps['shouldDisableMonth']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<MonthCalendarProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<MonthCalendarProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<MonthCalendarProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<MonthCalendarProps['timezone']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<MonthCalendarProps['value']>();
  /** MUI `onFocusedViewChange`. */
  readonly focusedViewChange =
    output<Parameters<NonNullable<MonthCalendarProps['onFocusedViewChange']>>[0]>();
  /** MUI `onMonthFocus`. */
  readonly monthFocus = output<Parameters<NonNullable<MonthCalendarProps['onMonthFocus']>>[0]>();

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

  readonly react = injectReactComponent(MonthCalendar, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
    },
    props: () => ({
      disabled: this.field.disabled(),
    }),
  });
}
