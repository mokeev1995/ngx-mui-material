import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  model,
  output,
  type InputSignal,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { StaticDatePicker, type StaticDatePickerProps } from '@mui/x-date-pickers/StaticDatePicker';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { injectPickerValidation } from '../internal/picker-validation';

/**
 * MUI `StaticDatePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/date-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-static-date-picker',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiStaticDatePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStaticDatePicker implements FormValueControl<StaticDatePickerProps['value']> {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<StaticDatePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<StaticDatePickerProps['className']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<StaticDatePickerProps['dayOfWeekFormatter']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<StaticDatePickerProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<StaticDatePickerProps['disableHighlightToday']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<StaticDatePickerProps['disablePast']>();
  /** MUI `displayStaticWrapperAs` prop. */
  readonly displayStaticWrapperAs = input<StaticDatePickerProps['displayStaticWrapperAs']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<StaticDatePickerProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<StaticDatePickerProps['fixedWeekNumber']>();
  /** MUI `loading` prop. */
  readonly loading = input<StaticDatePickerProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<StaticDatePickerProps['localeText']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<StaticDatePickerProps['maxDate']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<StaticDatePickerProps['minDate']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<StaticDatePickerProps['monthsPerRow']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<StaticDatePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<StaticDatePickerProps['orientation']> =
    input<StaticDatePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<StaticDatePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<StaticDatePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<StaticDatePickerProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<StaticDatePickerProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<StaticDatePickerProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<StaticDatePickerProps['shouldDisableMonth']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<StaticDatePickerProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth =
    input<StaticDatePickerProps['showDaysOutsideCurrentMonth']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<StaticDatePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<StaticDatePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<StaticDatePickerProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<StaticDatePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<StaticDatePickerProps['viewRenderers']> =
    input<StaticDatePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<StaticDatePickerProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<StaticDatePickerProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<StaticDatePickerProps['yearsPerRow']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<StaticDatePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<StaticDatePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<StaticDatePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<StaticDatePickerProps['onError']>>[0]>();
  /** MUI `onMonthChange`. */
  readonly monthChange =
    output<Parameters<NonNullable<StaticDatePickerProps['onMonthChange']>>[0]>();
  /** MUI `onYearChange`. */
  readonly yearChange = output<Parameters<NonNullable<StaticDatePickerProps['onYearChange']>>[0]>();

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
  private readonly validation = injectPickerValidation();
  private readonly attributes = inject(MuiDomAttributes, { self: true });

  readonly react = injectReactComponent(StaticDatePicker, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
      cancelled: 'onCancel',
      closed: 'onClose',
    },
    props: () => {
      const slotProps = this.slotProps();
      const attributes = Object.fromEntries(
        Object.entries(this.attributes.attributes()).filter(([, value]) => value !== undefined),
      );
      return {
        onError: (error) => {
          this.validation.report(error);
          this.errored.emit(error);
        },
        disabled: this.field.disabled(),
        readOnly: this.readOnly() || this.field.readonly() || undefined,
        slotProps: { ...slotProps, layout: { ...attributes, ...(slotProps?.layout as object) } },
      };
    },
  });
}
