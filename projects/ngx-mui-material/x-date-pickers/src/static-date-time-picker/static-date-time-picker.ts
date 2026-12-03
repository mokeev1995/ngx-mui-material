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
import {
  StaticDateTimePicker,
  type StaticDateTimePickerProps,
} from '@mui/x-date-pickers/StaticDateTimePicker';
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
 * MUI `StaticDateTimePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/StaticDateTimePicker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-static-date-time-picker',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiStaticDateTimePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStaticDateTimePicker implements FormValueControl<
  StaticDateTimePickerProps['value']
> {
  /** MUI `ampm` prop. */
  readonly ampm = input<StaticDateTimePickerProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<StaticDateTimePickerProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<StaticDateTimePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<StaticDateTimePickerProps['className']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<StaticDateTimePickerProps['dayOfWeekFormatter']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<StaticDateTimePickerProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<StaticDateTimePickerProps['disableHighlightToday']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<StaticDateTimePickerProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<StaticDateTimePickerProps['disablePast']>();
  /** MUI `displayStaticWrapperAs` prop. */
  readonly displayStaticWrapperAs = input<StaticDateTimePickerProps['displayStaticWrapperAs']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<StaticDateTimePickerProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<StaticDateTimePickerProps['fixedWeekNumber']>();
  /** MUI `loading` prop. */
  readonly loading = input<StaticDateTimePickerProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<StaticDateTimePickerProps['localeText']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<StaticDateTimePickerProps['maxDate']>();
  /** MUI `maxDateTime` prop. */
  readonly maxDateTime = input<StaticDateTimePickerProps['maxDateTime']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<StaticDateTimePickerProps['maxTime']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<StaticDateTimePickerProps['minDate']>();
  /** MUI `minDateTime` prop. */
  readonly minDateTime = input<StaticDateTimePickerProps['minDateTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<StaticDateTimePickerProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<StaticDateTimePickerProps['minutesStep']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<StaticDateTimePickerProps['monthsPerRow']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<StaticDateTimePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<StaticDateTimePickerProps['orientation']> =
    input<StaticDateTimePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<StaticDateTimePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<StaticDateTimePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<StaticDateTimePickerProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<StaticDateTimePickerProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<StaticDateTimePickerProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<StaticDateTimePickerProps['shouldDisableMonth']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<StaticDateTimePickerProps['shouldDisableTime']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<StaticDateTimePickerProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth =
    input<StaticDateTimePickerProps['showDaysOutsideCurrentMonth']>();
  /** MUI `skipDisabled` prop. */
  readonly skipDisabled = input<StaticDateTimePickerProps['skipDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<StaticDateTimePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<StaticDateTimePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<StaticDateTimePickerProps['sx']>();
  /** MUI `thresholdToRenderTimeInASingleColumn` prop. */
  readonly thresholdToRenderTimeInASingleColumn =
    input<StaticDateTimePickerProps['thresholdToRenderTimeInASingleColumn']>();
  /** MUI `timeSteps` prop. */
  readonly timeSteps = input<StaticDateTimePickerProps['timeSteps']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<StaticDateTimePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<StaticDateTimePickerProps['viewRenderers']> =
    input<StaticDateTimePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<StaticDateTimePickerProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<StaticDateTimePickerProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<StaticDateTimePickerProps['yearsPerRow']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<StaticDateTimePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<StaticDateTimePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<StaticDateTimePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<StaticDateTimePickerProps['onError']>>[0]>();
  /** MUI `onMonthChange`. */
  readonly monthChange =
    output<Parameters<NonNullable<StaticDateTimePickerProps['onMonthChange']>>[0]>();
  /** MUI `onYearChange`. */
  readonly yearChange =
    output<Parameters<NonNullable<StaticDateTimePickerProps['onYearChange']>>[0]>();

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

  readonly react = injectReactComponent(StaticDateTimePicker, {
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
