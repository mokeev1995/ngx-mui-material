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
  MobileDateTimePicker,
  type MobileDateTimePickerProps,
} from '@mui/x-date-pickers/MobileDateTimePicker';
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
 * MUI `MobileDateTimePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/date-time-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-mobile-date-time-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiMobileDateTimePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMobileDateTimePicker implements FormValueControl<
  MobileDateTimePickerProps['value']
> {
  /** MUI `ampm` prop. */
  readonly ampm = input<MobileDateTimePickerProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<MobileDateTimePickerProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<MobileDateTimePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<MobileDateTimePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<MobileDateTimePickerProps['closeOnSelect']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<MobileDateTimePickerProps['dayOfWeekFormatter']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<MobileDateTimePickerProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<MobileDateTimePickerProps['disableHighlightToday']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<MobileDateTimePickerProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<MobileDateTimePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<MobileDateTimePickerProps['disablePast']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<MobileDateTimePickerProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<MobileDateTimePickerProps['fixedWeekNumber']>();
  /** MUI `format` prop. */
  readonly format = input<MobileDateTimePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<MobileDateTimePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus =
    input<MobileDateTimePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<MobileDateTimePickerProps['label']>();
  /** MUI `loading` prop. */
  readonly loading = input<MobileDateTimePickerProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<MobileDateTimePickerProps['localeText']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<MobileDateTimePickerProps['maxDate']>();
  /** MUI `maxDateTime` prop. */
  readonly maxDateTime = input<MobileDateTimePickerProps['maxDateTime']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<MobileDateTimePickerProps['maxTime']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<MobileDateTimePickerProps['minDate']>();
  /** MUI `minDateTime` prop. */
  readonly minDateTime = input<MobileDateTimePickerProps['minDateTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<MobileDateTimePickerProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<MobileDateTimePickerProps['minutesStep']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<MobileDateTimePickerProps['monthsPerRow']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<MobileDateTimePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<MobileDateTimePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<MobileDateTimePickerProps['orientation']> =
    input<MobileDateTimePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<MobileDateTimePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<MobileDateTimePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<MobileDateTimePickerProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<MobileDateTimePickerProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<MobileDateTimePickerProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<MobileDateTimePickerProps['shouldDisableMonth']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<MobileDateTimePickerProps['shouldDisableTime']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<MobileDateTimePickerProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth =
    input<MobileDateTimePickerProps['showDaysOutsideCurrentMonth']>();
  /** MUI `skipDisabled` prop. */
  readonly skipDisabled = input<MobileDateTimePickerProps['skipDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<MobileDateTimePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<MobileDateTimePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<MobileDateTimePickerProps['sx']>();
  /** MUI `thresholdToRenderTimeInASingleColumn` prop. */
  readonly thresholdToRenderTimeInASingleColumn =
    input<MobileDateTimePickerProps['thresholdToRenderTimeInASingleColumn']>();
  /** MUI `timeSteps` prop. */
  readonly timeSteps = input<MobileDateTimePickerProps['timeSteps']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<MobileDateTimePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<MobileDateTimePickerProps['viewRenderers']> =
    input<MobileDateTimePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<MobileDateTimePickerProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<MobileDateTimePickerProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<MobileDateTimePickerProps['yearsPerRow']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<MobileDateTimePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<MobileDateTimePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<MobileDateTimePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<MobileDateTimePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<MobileDateTimePickerProps['onError']>>[0]>();
  /** MUI `onMonthChange`. */
  readonly monthChange =
    output<Parameters<NonNullable<MobileDateTimePickerProps['onMonthChange']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output();
  /** MUI `onYearChange`. */
  readonly yearChange =
    output<Parameters<NonNullable<MobileDateTimePickerProps['onYearChange']>>[0]>();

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

  readonly react = injectReactComponent(MobileDateTimePicker, {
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
