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
import { MobileDatePicker, type MobileDatePickerProps } from '@mui/x-date-pickers/MobileDatePicker';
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
 * MUI `MobileDatePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/date-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-mobile-date-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiMobileDatePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMobileDatePicker implements FormValueControl<MobileDatePickerProps['value']> {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<MobileDatePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<MobileDatePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<MobileDatePickerProps['closeOnSelect']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<MobileDatePickerProps['dayOfWeekFormatter']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<MobileDatePickerProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<MobileDatePickerProps['disableHighlightToday']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<MobileDatePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<MobileDatePickerProps['disablePast']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<MobileDatePickerProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<MobileDatePickerProps['fixedWeekNumber']>();
  /** MUI `format` prop. */
  readonly format = input<MobileDatePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<MobileDatePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus = input<MobileDatePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<MobileDatePickerProps['label']>();
  /** MUI `loading` prop. */
  readonly loading = input<MobileDatePickerProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<MobileDatePickerProps['localeText']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<MobileDatePickerProps['maxDate']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<MobileDatePickerProps['minDate']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<MobileDatePickerProps['monthsPerRow']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<MobileDatePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<MobileDatePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<MobileDatePickerProps['orientation']> =
    input<MobileDatePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<MobileDatePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<MobileDatePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<MobileDatePickerProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<MobileDatePickerProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<MobileDatePickerProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<MobileDatePickerProps['shouldDisableMonth']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<MobileDatePickerProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth =
    input<MobileDatePickerProps['showDaysOutsideCurrentMonth']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<MobileDatePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<MobileDatePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<MobileDatePickerProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<MobileDatePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<MobileDatePickerProps['viewRenderers']> =
    input<MobileDatePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<MobileDatePickerProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<MobileDatePickerProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<MobileDatePickerProps['yearsPerRow']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<MobileDatePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<MobileDatePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<MobileDatePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<MobileDatePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<MobileDatePickerProps['onError']>>[0]>();
  /** MUI `onMonthChange`. */
  readonly monthChange =
    output<Parameters<NonNullable<MobileDatePickerProps['onMonthChange']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output();
  /** MUI `onYearChange`. */
  readonly yearChange = output<Parameters<NonNullable<MobileDatePickerProps['onYearChange']>>[0]>();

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

  readonly react = injectReactComponent(MobileDatePicker, {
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
