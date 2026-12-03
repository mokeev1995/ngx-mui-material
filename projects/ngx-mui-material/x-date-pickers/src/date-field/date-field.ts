import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
  type InputSignal,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { DateField, type DateFieldProps } from '@mui/x-date-pickers/DateField';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { injectPickerValidation } from '../internal/picker-validation';

/**
 * MUI `DateField`.
 *
 * @see https://mui.com/x/react-date-pickers/date-field/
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
  selector: 'mui-date-field',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiDateField)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDateField implements FormValueControl<DateFieldProps['value']> {
  /** MUI `areAllSectionsEmpty` prop. */
  readonly areAllSectionsEmpty = input<DateFieldProps['areAllSectionsEmpty']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DateFieldProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes: InputSignal<DateFieldProps['classes']> = input<DateFieldProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DateFieldProps['className']>();
  /** MUI `clearable` prop. */
  readonly clearable = input<DateFieldProps['clearable']>();
  /** MUI `clearButtonPosition` prop. */
  readonly clearButtonPosition = input<DateFieldProps['clearButtonPosition']>();
  /** MUI `color` prop. */
  readonly color = input<DateFieldProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<DateFieldProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DateFieldProps['disableFuture']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DateFieldProps['disablePast']>();
  /** MUI `endAdornment` prop. */
  readonly endAdornment = input<DateFieldProps['endAdornment']>();
  /** MUI `error` prop. */
  readonly error = input<DateFieldProps['error']>();
  /** MUI `focused` prop. */
  readonly focused = input<DateFieldProps['focused']>();
  /** MUI `format` prop. */
  readonly format = input<DateFieldProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<DateFieldProps['formatDensity']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<DateFieldProps['fullWidth']>();
  /** MUI `helperText` prop. */
  readonly helperText = input<DateFieldProps['helperText']>();
  /** MUI `hiddenLabel` prop. */
  readonly hiddenLabel = input<DateFieldProps['hiddenLabel']>();
  /** MUI `label` prop. */
  readonly label = input<DateFieldProps['label']>();
  /** MUI `margin` prop. */
  readonly margin = input<DateFieldProps['margin']>();
  /** MUI `maxDate` prop. */
  readonly maxDate = input<DateFieldProps['maxDate']>();
  /** MUI `minDate` prop. */
  readonly minDate = input<DateFieldProps['minDate']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `openPickerButtonPosition` prop. */
  readonly openPickerButtonPosition = input<DateFieldProps['openPickerButtonPosition']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DateFieldProps['readOnly']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DateFieldProps['referenceDate']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `shouldDisableDate` prop. */
  readonly shouldDisableDate = input<DateFieldProps['shouldDisableDate']>();
  /** MUI `shouldDisableMonth` prop. */
  readonly shouldDisableMonth = input<DateFieldProps['shouldDisableMonth']>();
  /** MUI `shouldDisableYear` prop. */
  readonly shouldDisableYear = input<DateFieldProps['shouldDisableYear']>();
  /** MUI `shouldRespectLeadingZeros` prop. */
  readonly shouldRespectLeadingZeros = input<DateFieldProps['shouldRespectLeadingZeros']>();
  /** MUI `size` prop. */
  readonly size = input<DateFieldProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DateFieldProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DateFieldProps['slots']>();
  /** MUI `startAdornment` prop. */
  readonly startAdornment = input<DateFieldProps['startAdornment']>();
  /** MUI `sx` prop. */
  readonly sx = input<DateFieldProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DateFieldProps['timezone']>();
  /** MUI `variant` prop. */
  readonly variant = input<DateFieldProps['variant']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<DateFieldProps['selectedSections']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DateFieldProps['value']>();
  /** MUI `onClear`. */
  readonly clear = output<Parameters<NonNullable<DateFieldProps['onClear']>>[0]>();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<DateFieldProps['onError']>>[0]>();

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

  readonly react = injectReactComponent(DateField, {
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
