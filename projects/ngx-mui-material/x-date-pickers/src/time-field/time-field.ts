import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { TimeField, type TimeFieldProps } from '@mui/x-date-pickers/TimeField';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { injectPickerValidation } from '../internal/picker-validation';

/**
 * MUI `TimeField`.
 *
 * @see https://mui.com/x/react-date-pickers/time-field/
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
  selector: 'mui-time-field',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiTimeField)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimeField implements FormValueControl<TimeFieldProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<TimeFieldProps['ampm']>();
  /** MUI `areAllSectionsEmpty` prop. */
  readonly areAllSectionsEmpty = input<TimeFieldProps['areAllSectionsEmpty']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<TimeFieldProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<TimeFieldProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimeFieldProps['className']>();
  /** MUI `clearable` prop. */
  readonly clearable = input<TimeFieldProps['clearable']>();
  /** MUI `clearButtonPosition` prop. */
  readonly clearButtonPosition = input<TimeFieldProps['clearButtonPosition']>();
  /** MUI `color` prop. */
  readonly color = input<TimeFieldProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<TimeFieldProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<TimeFieldProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<TimeFieldProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<TimeFieldProps['disablePast']>();
  /** MUI `endAdornment` prop. */
  readonly endAdornment = input<TimeFieldProps['endAdornment']>();
  /** MUI `error` prop. */
  readonly error = input<TimeFieldProps['error']>();
  /** MUI `focused` prop. */
  readonly focused = input<TimeFieldProps['focused']>();
  /** MUI `format` prop. */
  readonly format = input<TimeFieldProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<TimeFieldProps['formatDensity']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<TimeFieldProps['fullWidth']>();
  /** MUI `helperText` prop. */
  readonly helperText = input<TimeFieldProps['helperText']>();
  /** MUI `hiddenLabel` prop. */
  readonly hiddenLabel = input<TimeFieldProps['hiddenLabel']>();
  /** MUI `label` prop. */
  readonly label = input<TimeFieldProps['label']>();
  /** MUI `margin` prop. */
  readonly margin = input<TimeFieldProps['margin']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<TimeFieldProps['maxTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<TimeFieldProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<TimeFieldProps['minutesStep']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `openPickerButtonPosition` prop. */
  readonly openPickerButtonPosition = input<TimeFieldProps['openPickerButtonPosition']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<TimeFieldProps['readOnly']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<TimeFieldProps['referenceDate']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<TimeFieldProps['shouldDisableTime']>();
  /** MUI `shouldRespectLeadingZeros` prop. */
  readonly shouldRespectLeadingZeros = input<TimeFieldProps['shouldRespectLeadingZeros']>();
  /** MUI `size` prop. */
  readonly size = input<TimeFieldProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TimeFieldProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TimeFieldProps['slots']>();
  /** MUI `startAdornment` prop. */
  readonly startAdornment = input<TimeFieldProps['startAdornment']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimeFieldProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<TimeFieldProps['timezone']>();
  /** MUI `variant` prop. */
  readonly variant = input<TimeFieldProps['variant']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<TimeFieldProps['selectedSections']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<TimeFieldProps['value']>();
  /** MUI `onClear`. */
  readonly clear = output<Parameters<NonNullable<TimeFieldProps['onClear']>>[0]>();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<TimeFieldProps['onError']>>[0]>();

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

  readonly react = injectReactComponent(TimeField, {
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
