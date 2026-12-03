import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
  type InputSignal,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { YearCalendar, type YearCalendarProps } from '@mui/x-date-pickers/YearCalendar';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `YearCalendar`.
 *
 * @see https://mui.com/x/react-date-pickers/date-calendar/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-year-calendar',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiYearCalendar)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiYearCalendar implements FormValueControl<YearCalendarProps['value']> {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<YearCalendarProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes: InputSignal<YearCalendarProps['classes']> =
    input<YearCalendarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<YearCalendarProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<YearCalendarProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<YearCalendarProps['disableHighlightToday']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<YearCalendarProps['disablePast']>();
  /** MUI `gridLabelId` prop. */
  readonly gridLabelId = input<YearCalendarProps['gridLabelId']>();
  /** MUI `hasFocus` prop. */
  readonly hasFocus = input<YearCalendarProps['hasFocus']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<YearCalendarProps['maxDate']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<YearCalendarProps['minDate']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<YearCalendarProps['readOnly']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<YearCalendarProps['referenceDate']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<YearCalendarProps['shouldDisableYear']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<YearCalendarProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<YearCalendarProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<YearCalendarProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<YearCalendarProps['timezone']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<YearCalendarProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<YearCalendarProps['yearsPerRow']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<YearCalendarProps['value']>();
  /** MUI `onFocusedViewChange`. */
  readonly focusedViewChange =
    output<Parameters<NonNullable<YearCalendarProps['onFocusedViewChange']>>[0]>();
  /** MUI `onYearFocus`. */
  readonly yearFocus = output<Parameters<NonNullable<YearCalendarProps['onYearFocus']>>[0]>();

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

  readonly react = injectReactComponent(YearCalendar, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
    },
    props: () => ({
      disabled: this.field.disabled(),
    }),
  });
}
