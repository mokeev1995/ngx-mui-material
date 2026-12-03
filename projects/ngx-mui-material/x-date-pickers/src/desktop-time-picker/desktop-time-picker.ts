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
  DesktopTimePicker,
  type DesktopTimePickerProps,
} from '@mui/x-date-pickers/DesktopTimePicker';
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
 * MUI `DesktopTimePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/time-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-desktop-time-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiDesktopTimePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDesktopTimePicker implements FormValueControl<DesktopTimePickerProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<DesktopTimePickerProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<DesktopTimePickerProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<DesktopTimePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<DesktopTimePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<DesktopTimePickerProps['closeOnSelect']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<DesktopTimePickerProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<DesktopTimePickerProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<DesktopTimePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<DesktopTimePickerProps['disablePast']>();
  /** MUI `format` prop. */
  readonly format = input<DesktopTimePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<DesktopTimePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus = input<DesktopTimePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<DesktopTimePickerProps['label']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<DesktopTimePickerProps['localeText']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<DesktopTimePickerProps['maxTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<DesktopTimePickerProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<DesktopTimePickerProps['minutesStep']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<DesktopTimePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<DesktopTimePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<DesktopTimePickerProps['orientation']> =
    input<DesktopTimePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<DesktopTimePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<DesktopTimePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<DesktopTimePickerProps['referenceDate']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<DesktopTimePickerProps['shouldDisableTime']>();
  /** MUI `skipDisabled` prop. */
  readonly skipDisabled = input<DesktopTimePickerProps['skipDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<DesktopTimePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DesktopTimePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<DesktopTimePickerProps['sx']>();
  /** MUI `thresholdToRenderTimeInASingleColumn` prop. */
  readonly thresholdToRenderTimeInASingleColumn =
    input<DesktopTimePickerProps['thresholdToRenderTimeInASingleColumn']>();
  /** MUI `timeSteps` prop. */
  readonly timeSteps = input<DesktopTimePickerProps['timeSteps']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<DesktopTimePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<DesktopTimePickerProps['viewRenderers']> =
    input<DesktopTimePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<DesktopTimePickerProps['views']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<DesktopTimePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<DesktopTimePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<DesktopTimePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<DesktopTimePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<DesktopTimePickerProps['onError']>>[0]>();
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

  readonly react = injectReactComponent(DesktopTimePicker, {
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
