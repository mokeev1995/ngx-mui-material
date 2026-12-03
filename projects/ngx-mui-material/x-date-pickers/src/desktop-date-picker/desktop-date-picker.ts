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
  DesktopDatePicker,
  type DesktopDatePickerProps,
} from '@mui/x-date-pickers/DesktopDatePicker';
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
 * MUI `DesktopDatePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/date-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-desktop-date-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiDesktopDatePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDesktopDatePicker implements FormValueControl<DesktopDatePickerProps['value']> {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DesktopDatePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<DesktopDatePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<DesktopDatePickerProps['closeOnSelect']>();
  /** MUI `dayOfWeekFormatter` prop. */
  readonly dayOfWeekFormatter = input<DesktopDatePickerProps['dayOfWeekFormatter']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DesktopDatePickerProps['disableFuture']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<DesktopDatePickerProps['disableHighlightToday']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<DesktopDatePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DesktopDatePickerProps['disablePast']>();
  /** MUI `displayWeekNumber` prop. */
  readonly displayWeekNumber = input<DesktopDatePickerProps['displayWeekNumber']>();
  /** MUI `fixedWeekNumber` prop. */
  readonly fixedWeekNumber = input<DesktopDatePickerProps['fixedWeekNumber']>();
  /** MUI `format` prop. */
  readonly format = input<DesktopDatePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<DesktopDatePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus = input<DesktopDatePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<DesktopDatePickerProps['label']>();
  /** MUI `loading` prop. */
  readonly loading = input<DesktopDatePickerProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<DesktopDatePickerProps['localeText']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<DesktopDatePickerProps['maxDate']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<DesktopDatePickerProps['minDate']>();
  /** MUI `monthsPerRow` prop. */
  readonly monthsPerRow = input<DesktopDatePickerProps['monthsPerRow']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<DesktopDatePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<DesktopDatePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<DesktopDatePickerProps['orientation']> =
    input<DesktopDatePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DesktopDatePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<DesktopDatePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DesktopDatePickerProps['referenceDate']>();
  /** MUI `renderLoading` prop. */
  readonly renderLoading = input<DesktopDatePickerProps['renderLoading']>();
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<DesktopDatePickerProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<DesktopDatePickerProps['shouldDisableMonth']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<DesktopDatePickerProps['shouldDisableYear']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth =
    input<DesktopDatePickerProps['showDaysOutsideCurrentMonth']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DesktopDatePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DesktopDatePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DesktopDatePickerProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DesktopDatePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<DesktopDatePickerProps['viewRenderers']> =
    input<DesktopDatePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<DesktopDatePickerProps['views']>();
  /** MUI `yearsOrder` prop. */
  readonly yearsOrder = input<DesktopDatePickerProps['yearsOrder']>();
  /** MUI `yearsPerRow` prop. */
  readonly yearsPerRow = input<DesktopDatePickerProps['yearsPerRow']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<DesktopDatePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<DesktopDatePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DesktopDatePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<DesktopDatePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<DesktopDatePickerProps['onError']>>[0]>();
  /** MUI `onMonthChange`. */
  readonly monthChange =
    output<Parameters<NonNullable<DesktopDatePickerProps['onMonthChange']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output();
  /** MUI `onYearChange`. */
  readonly yearChange =
    output<Parameters<NonNullable<DesktopDatePickerProps['onYearChange']>>[0]>();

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

  readonly react = injectReactComponent(DesktopDatePicker, {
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
