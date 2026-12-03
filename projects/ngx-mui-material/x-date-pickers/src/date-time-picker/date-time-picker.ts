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
import { DateTimePicker, type DateTimePickerProps } from '@mui/x-date-pickers/DateTimePicker';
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
import { mergeTextFieldSlot } from '../internal/text-field-slot';

/**
 * MUI `DateTimePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/date-time-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-date-time-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiDateTimePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDateTimePicker implements FormValueControl<DateTimePickerProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<DateTimePickerProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<DateTimePickerProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DateTimePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<DateTimePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<DateTimePickerProps['closeOnSelect']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<DateTimePickerProps['dayOfWeekFormatter']>();
  /** MUI `desktopModeMediaQuery` prop. */
  readonly desktopModeMediaQuery = input<DateTimePickerProps['desktopModeMediaQuery']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DateTimePickerProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<DateTimePickerProps['disableHighlightToday']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<DateTimePickerProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<DateTimePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DateTimePickerProps['disablePast']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<DateTimePickerProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<DateTimePickerProps['fixedWeekNumber']>();
  /** MUI `format` prop. */
  readonly format = input<DateTimePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<DateTimePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus = input<DateTimePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<DateTimePickerProps['label']>();
  /** MUI `loading` prop. */
  readonly loading = input<DateTimePickerProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<DateTimePickerProps['localeText']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<DateTimePickerProps['maxDate']>();
  /** MUI `maxDateTime` prop. */
  readonly maxDateTime = input<DateTimePickerProps['maxDateTime']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<DateTimePickerProps['maxTime']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<DateTimePickerProps['minDate']>();
  /** MUI `minDateTime` prop. */
  readonly minDateTime = input<DateTimePickerProps['minDateTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<DateTimePickerProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<DateTimePickerProps['minutesStep']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<DateTimePickerProps['monthsPerRow']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<DateTimePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<DateTimePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<DateTimePickerProps['orientation']> =
    input<DateTimePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DateTimePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<DateTimePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DateTimePickerProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<DateTimePickerProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<DateTimePickerProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<DateTimePickerProps['shouldDisableMonth']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<DateTimePickerProps['shouldDisableTime']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<DateTimePickerProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth =
    input<DateTimePickerProps['showDaysOutsideCurrentMonth']>();
  /** MUI `skipDisabled` prop. */
  readonly skipDisabled = input<DateTimePickerProps['skipDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DateTimePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DateTimePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DateTimePickerProps['sx']>();
  /** MUI `thresholdToRenderTimeInASingleColumn` prop. */
  readonly thresholdToRenderTimeInASingleColumn =
    input<DateTimePickerProps['thresholdToRenderTimeInASingleColumn']>();
  /** MUI `timeSteps` prop. */
  readonly timeSteps = input<DateTimePickerProps['timeSteps']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DateTimePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<DateTimePickerProps['viewRenderers']> =
    input<DateTimePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<DateTimePickerProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<DateTimePickerProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<DateTimePickerProps['yearsPerRow']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<DateTimePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<DateTimePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DateTimePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<DateTimePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<DateTimePickerProps['onError']>>[0]>();
  /** MUI `onMonthChange`. */
  readonly monthChange = output<Parameters<NonNullable<DateTimePickerProps['onMonthChange']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output();
  /** MUI `onYearChange`. */
  readonly yearChange = output<Parameters<NonNullable<DateTimePickerProps['onYearChange']>>[0]>();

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

  readonly react = injectReactComponent(DateTimePicker, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
      cancelled: 'onCancel',
      opened: 'onOpen',
    },
    props: () => ({
      name: this.name() || undefined,
      onError: (error) => {
        this.validation.report(error);
        this.errored.emit(error);
      },
      disabled: this.field.disabled(),
      readOnly: this.readOnly() || this.field.readonly() || undefined,
      onClose: () => {
        this.closed.emit();
        this.touch.emit();
      },
      slotProps: mergeTextFieldSlot(this.slotProps(), {
        error: this.field.error() || undefined,
        helperText: this.field.helperText(),
        required: this.field.required() || undefined,
        ...Object.fromEntries(
          Object.entries(this.attributes.attributes()).filter(([, value]) => value !== undefined),
        ),
        onBlur: () => this.touch.emit(),
      }),
    }),
  });
}
