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
import { DatePicker, type DatePickerProps } from '@mui/x-date-pickers/DatePicker';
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
 * MUI `DatePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/date-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-date-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiDatePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDatePicker implements FormValueControl<DatePickerProps['value']> {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DatePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<DatePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<DatePickerProps['closeOnSelect']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<DatePickerProps['dayOfWeekFormatter']>();
  /** MUI `desktopModeMediaQuery` prop. */
  readonly desktopModeMediaQuery = input<DatePickerProps['desktopModeMediaQuery']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DatePickerProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<DatePickerProps['disableHighlightToday']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<DatePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DatePickerProps['disablePast']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<DatePickerProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<DatePickerProps['fixedWeekNumber']>();
  /** MUI `format` prop. */
  readonly format = input<DatePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<DatePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus = input<DatePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<DatePickerProps['label']>();
  /** MUI `loading` prop. */
  readonly loading = input<DatePickerProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<DatePickerProps['localeText']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<DatePickerProps['maxDate']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<DatePickerProps['minDate']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<DatePickerProps['monthsPerRow']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<DatePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<DatePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<DatePickerProps['orientation']> =
    input<DatePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DatePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<DatePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DatePickerProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<DatePickerProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<DatePickerProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<DatePickerProps['shouldDisableMonth']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<DatePickerProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth = input<DatePickerProps['showDaysOutsideCurrentMonth']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DatePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DatePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DatePickerProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DatePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<DatePickerProps['viewRenderers']> =
    input<DatePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<DatePickerProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<DatePickerProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<DatePickerProps['yearsPerRow']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<DatePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<DatePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DatePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<DatePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<DatePickerProps['onError']>>[0]>();
  /** MUI `onMonthChange`. */
  readonly monthChange = output<Parameters<NonNullable<DatePickerProps['onMonthChange']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output();
  /** MUI `onYearChange`. */
  readonly yearChange = output<Parameters<NonNullable<DatePickerProps['onYearChange']>>[0]>();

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

  readonly react = injectReactComponent(DatePicker, {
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
