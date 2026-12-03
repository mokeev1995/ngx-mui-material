import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { DateTimeField, type DateTimeFieldProps } from '@mui/x-date-pickers/DateTimeField';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { injectPickerValidation } from '../internal/picker-validation';

/**
 * MUI `DateTimeField`.
 *
 * @see https://mui.com/x/react-date-pickers/date-time-field/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude fieldRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude onBlur — native DOM event: bind (blur) on the host
 * @muiExclude onClick — native DOM event: bind (click) on the host
 * @muiExclude onFocus — native DOM event: bind (focus) on the host
 * @muiExclude onInput — native DOM event: bind (input) on the host
 * @muiExclude onKeyDown — native DOM event: bind (keydown) on the host
 * @muiExclude onMouseDown — native DOM event: bind (mousedown) on the host
 * @muiExclude onPaste — native DOM event: bind (paste) on the host
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-date-time-field',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiDateTimeField)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDateTimeField implements FormValueControl<DateTimeFieldProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<DateTimeFieldProps['ampm']>();
  /** MUI `areAllSectionsEmpty` prop. */
  readonly areAllSectionsEmpty = input<DateTimeFieldProps['areAllSectionsEmpty']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DateTimeFieldProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<DateTimeFieldProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DateTimeFieldProps['className']>();
  /** MUI `clearable` prop. */
  readonly clearable = input<DateTimeFieldProps['clearable']>();
  /** MUI `clearButtonPosition` prop. */
  readonly clearButtonPosition = input<DateTimeFieldProps['clearButtonPosition']>();
  /** MUI `color` prop. */
  readonly color = input<DateTimeFieldProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<DateTimeFieldProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DateTimeFieldProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<DateTimeFieldProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DateTimeFieldProps['disablePast']>();
  /** MUI `endAdornment` prop. */
  readonly endAdornment = input<DateTimeFieldProps['endAdornment']>();
  /** MUI `error` prop. */
  readonly error = input<DateTimeFieldProps['error']>();
  /** MUI `focused` prop. */
  readonly focused = input<DateTimeFieldProps['focused']>();
  /** MUI `format` prop. */
  readonly format = input<DateTimeFieldProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<DateTimeFieldProps['formatDensity']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<DateTimeFieldProps['fullWidth']>();
  /** MUI `helperText` prop. */
  readonly helperText = input<DateTimeFieldProps['helperText']>();
  /** MUI `hiddenLabel` prop. */
  readonly hiddenLabel = input<DateTimeFieldProps['hiddenLabel']>();
  /** MUI `label` prop. */
  readonly label = input<DateTimeFieldProps['label']>();
  /** MUI `margin` prop. */
  readonly margin = input<DateTimeFieldProps['margin']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<DateTimeFieldProps['maxDate']>();
  /** MUI `maxDateTime` prop. */
  readonly maxDateTime = input<DateTimeFieldProps['maxDateTime']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<DateTimeFieldProps['maxTime']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<DateTimeFieldProps['minDate']>();
  /** MUI `minDateTime` prop. */
  readonly minDateTime = input<DateTimeFieldProps['minDateTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<DateTimeFieldProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<DateTimeFieldProps['minutesStep']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `openPickerButtonPosition` prop. */
  readonly openPickerButtonPosition = input<DateTimeFieldProps['openPickerButtonPosition']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DateTimeFieldProps['readOnly']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DateTimeFieldProps['referenceDate']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<DateTimeFieldProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<DateTimeFieldProps['shouldDisableMonth']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<DateTimeFieldProps['shouldDisableTime']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<DateTimeFieldProps['shouldDisableYear']>();
  /** MUI `shouldRespectLeadingZeros` prop. */
  readonly shouldRespectLeadingZeros = input<DateTimeFieldProps['shouldRespectLeadingZeros']>();
  /** MUI `size` prop. */
  readonly size = input<DateTimeFieldProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DateTimeFieldProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DateTimeFieldProps['slots']>();
  /** MUI `startAdornment` prop. */
  readonly startAdornment = input<DateTimeFieldProps['startAdornment']>();
  /** MUI `sx` prop. */
  readonly sx = input<DateTimeFieldProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DateTimeFieldProps['timezone']>();
  /** MUI `variant` prop. */
  readonly variant = input<DateTimeFieldProps['variant']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<DateTimeFieldProps['selectedSections']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DateTimeFieldProps['value']>();
  /** MUI `onClear`. */
  readonly clear = output<Parameters<NonNullable<DateTimeFieldProps['onClear']>>[0]>();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<DateTimeFieldProps['onError']>>[0]>();

  // Signal Forms contract (set by [formField]; PLAN §1.6)
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly readonly = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);
  private readonly validation = injectPickerValidation();

  readonly react = injectReactComponent(DateTimeField, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors'],
    outputs: {
      valueChange: 'onChange',
      touch: 'onBlur',
    },
    props: () => ({
      onError: (error) => {
        this.validation.report(error);
        this.errored.emit(error);
      },
      disabled: this.field.disabled(),
      required: this.field.required() || undefined,
      error: this.field.error() || undefined,
      helperText: this.field.helperText(),
      readOnly: this.readOnly() || this.field.readonly() || undefined,
    }),
  });
}
