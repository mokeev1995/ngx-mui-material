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
  DesktopDateTimePicker,
  type DesktopDateTimePickerProps,
} from '@mui/x-date-pickers/DesktopDateTimePicker';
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
 * MUI `DesktopDateTimePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/date-time-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-desktop-date-time-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiDesktopDateTimePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDesktopDateTimePicker implements FormValueControl<
  DesktopDateTimePickerProps['value']
> {
  /** MUI `ampm` prop. */
  readonly ampm = input<DesktopDateTimePickerProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<DesktopDateTimePickerProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DesktopDateTimePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<DesktopDateTimePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<DesktopDateTimePickerProps['closeOnSelect']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<DesktopDateTimePickerProps['dayOfWeekFormatter']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DesktopDateTimePickerProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<DesktopDateTimePickerProps['disableHighlightToday']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<DesktopDateTimePickerProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<DesktopDateTimePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DesktopDateTimePickerProps['disablePast']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<DesktopDateTimePickerProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<DesktopDateTimePickerProps['fixedWeekNumber']>();
  /** MUI `format` prop. */
  readonly format = input<DesktopDateTimePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<DesktopDateTimePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus =
    input<DesktopDateTimePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<DesktopDateTimePickerProps['label']>();
  /** MUI `loading` prop. */
  readonly loading = input<DesktopDateTimePickerProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<DesktopDateTimePickerProps['localeText']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<DesktopDateTimePickerProps['maxDate']>();
  /** MUI `maxDateTime` prop. */
  readonly maxDateTime = input<DesktopDateTimePickerProps['maxDateTime']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<DesktopDateTimePickerProps['maxTime']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<DesktopDateTimePickerProps['minDate']>();
  /** MUI `minDateTime` prop. */
  readonly minDateTime = input<DesktopDateTimePickerProps['minDateTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<DesktopDateTimePickerProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<DesktopDateTimePickerProps['minutesStep']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<DesktopDateTimePickerProps['monthsPerRow']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<DesktopDateTimePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<DesktopDateTimePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<DesktopDateTimePickerProps['orientation']> =
    input<DesktopDateTimePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DesktopDateTimePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<DesktopDateTimePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DesktopDateTimePickerProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<DesktopDateTimePickerProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<DesktopDateTimePickerProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<DesktopDateTimePickerProps['shouldDisableMonth']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<DesktopDateTimePickerProps['shouldDisableTime']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<DesktopDateTimePickerProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth =
    input<DesktopDateTimePickerProps['showDaysOutsideCurrentMonth']>();
  /** MUI `skipDisabled` prop. */
  readonly skipDisabled = input<DesktopDateTimePickerProps['skipDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DesktopDateTimePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DesktopDateTimePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DesktopDateTimePickerProps['sx']>();
  /** MUI `thresholdToRenderTimeInASingleColumn` prop. */
  readonly thresholdToRenderTimeInASingleColumn =
    input<DesktopDateTimePickerProps['thresholdToRenderTimeInASingleColumn']>();
  /** MUI `timeSteps` prop. */
  readonly timeSteps = input<DesktopDateTimePickerProps['timeSteps']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DesktopDateTimePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<DesktopDateTimePickerProps['viewRenderers']> =
    input<DesktopDateTimePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<DesktopDateTimePickerProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<DesktopDateTimePickerProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<DesktopDateTimePickerProps['yearsPerRow']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<DesktopDateTimePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<DesktopDateTimePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DesktopDateTimePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<DesktopDateTimePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<DesktopDateTimePickerProps['onError']>>[0]>();
  /** MUI `onMonthChange`. */
  readonly monthChange =
    output<Parameters<NonNullable<DesktopDateTimePickerProps['onMonthChange']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output();
  /** MUI `onYearChange`. */
  readonly yearChange =
    output<Parameters<NonNullable<DesktopDateTimePickerProps['onYearChange']>>[0]>();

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

  readonly react = injectReactComponent(DesktopDateTimePicker, {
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
