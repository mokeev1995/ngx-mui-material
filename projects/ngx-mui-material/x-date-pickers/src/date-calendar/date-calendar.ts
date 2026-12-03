import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
  type InputSignal,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { DateCalendar, type DateCalendarProps } from '@mui/x-date-pickers/DateCalendar';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `DateCalendar`.
 *
 * @see https://mui.com/x/react-date-pickers/date-calendar/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-date-calendar',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiDateCalendar)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDateCalendar implements FormValueControl<DateCalendarProps['value']> {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DateCalendarProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes: InputSignal<DateCalendarProps['classes']> =
    input<DateCalendarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DateCalendarProps['className']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<DateCalendarProps['dayOfWeekFormatter']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DateCalendarProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<DateCalendarProps['disableHighlightToday']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DateCalendarProps['disablePast']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<DateCalendarProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<DateCalendarProps['fixedWeekNumber']>();
  /** MUI `loading` prop. */
  readonly loading = input<DateCalendarProps['loading']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<DateCalendarProps['maxDate']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<DateCalendarProps['minDate']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<DateCalendarProps['monthsPerRow']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<DateCalendarProps['openTo']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DateCalendarProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<DateCalendarProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DateCalendarProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<DateCalendarProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<DateCalendarProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<DateCalendarProps['shouldDisableMonth']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<DateCalendarProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth = input<DateCalendarProps['showDaysOutsideCurrentMonth']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DateCalendarProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DateCalendarProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DateCalendarProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DateCalendarProps['timezone']>();
  /** MUI `views` prop. */
  readonly views = input<DateCalendarProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<DateCalendarProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<DateCalendarProps['yearsPerRow']>();
  /** MUI `focusedView`, two-way: `[(focusedView)]`. */
  readonly focusedView = model<DateCalendarProps['focusedView']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<DateCalendarProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DateCalendarProps['value']>();
  /** MUI `onMonthChange`. */
  readonly monthChange = output<Parameters<NonNullable<DateCalendarProps['onMonthChange']>>[0]>();
  /** MUI `onYearChange`. */
  readonly yearChange = output<Parameters<NonNullable<DateCalendarProps['onYearChange']>>[0]>();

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

  readonly react = injectReactComponent(DateCalendar, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
    },
    props: () => ({
      disabled: this.field.disabled(),
    }),
  });
}
