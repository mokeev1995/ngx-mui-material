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
import { TimePicker, type TimePickerProps } from '@mui/x-date-pickers/TimePicker';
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
 * MUI `TimePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/time-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-time-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiTimePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimePicker implements FormValueControl<TimePickerProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<TimePickerProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<TimePickerProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<TimePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<TimePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<TimePickerProps['closeOnSelect']>();
  /** MUI `desktopModeMediaQuery` prop. */
  readonly desktopModeMediaQuery = input<TimePickerProps['desktopModeMediaQuery']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<TimePickerProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<TimePickerProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<TimePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<TimePickerProps['disablePast']>();
  /** MUI `format` prop. */
  readonly format = input<TimePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<TimePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus = input<TimePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<TimePickerProps['label']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<TimePickerProps['localeText']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<TimePickerProps['maxTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<TimePickerProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<TimePickerProps['minutesStep']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<TimePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<TimePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<TimePickerProps['orientation']> =
    input<TimePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<TimePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<TimePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<TimePickerProps['referenceDate']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<TimePickerProps['shouldDisableTime']>();
  /** MUI `skipDisabled` prop. */
  readonly skipDisabled = input<TimePickerProps['skipDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TimePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TimePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimePickerProps['sx']>();
  /** MUI `thresholdToRenderTimeInASingleColumn` prop. */
  readonly thresholdToRenderTimeInASingleColumn =
    input<TimePickerProps['thresholdToRenderTimeInASingleColumn']>();
  /** MUI `timeSteps` prop. */
  readonly timeSteps = input<TimePickerProps['timeSteps']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<TimePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<TimePickerProps['viewRenderers']> =
    input<TimePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<TimePickerProps['views']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<TimePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<TimePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<TimePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<TimePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<TimePickerProps['onError']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output();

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

  readonly react = injectReactComponent(TimePicker, {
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
