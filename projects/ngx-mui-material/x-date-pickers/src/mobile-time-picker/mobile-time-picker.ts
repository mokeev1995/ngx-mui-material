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
import { MobileTimePicker, type MobileTimePickerProps } from '@mui/x-date-pickers/MobileTimePicker';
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
 * MUI `MobileTimePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/time-picker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-mobile-time-picker',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiMobileTimePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMobileTimePicker implements FormValueControl<MobileTimePickerProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<MobileTimePickerProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<MobileTimePickerProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<MobileTimePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<MobileTimePickerProps['className']>();
  /** MUI `closeOnSelect` prop. */
  readonly closeOnSelect = input<MobileTimePickerProps['closeOnSelect']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<MobileTimePickerProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<MobileTimePickerProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disableOpenPicker` prop. */
  readonly disableOpenPicker = input<MobileTimePickerProps['disableOpenPicker']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<MobileTimePickerProps['disablePast']>();
  /** MUI `format` prop. */
  readonly format = input<MobileTimePickerProps['format']>();
  /** MUI `formatDensity` prop. */
  readonly formatDensity = input<MobileTimePickerProps['formatDensity']>();
  /** MUI `keepOpenDuringFieldFocus` prop. */
  readonly keepOpenDuringFieldFocus = input<MobileTimePickerProps['keepOpenDuringFieldFocus']>();
  /** MUI `label` prop. */
  readonly label = input<MobileTimePickerProps['label']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<MobileTimePickerProps['localeText']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<MobileTimePickerProps['maxTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<MobileTimePickerProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<MobileTimePickerProps['minutesStep']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `open` prop. */
  readonly open = input<MobileTimePickerProps['open']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<MobileTimePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<MobileTimePickerProps['orientation']> =
    input<MobileTimePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<MobileTimePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<MobileTimePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<MobileTimePickerProps['referenceDate']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<MobileTimePickerProps['shouldDisableTime']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<MobileTimePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<MobileTimePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<MobileTimePickerProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<MobileTimePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<MobileTimePickerProps['viewRenderers']> =
    input<MobileTimePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<MobileTimePickerProps['views']>();
  /** MUI `selectedSections`, two-way: `[(selectedSections)]`. */
  readonly selectedSections = model<MobileTimePickerProps['selectedSections']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<MobileTimePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<MobileTimePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<MobileTimePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<MobileTimePickerProps['onError']>>[0]>();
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

  readonly react = injectReactComponent(MobileTimePicker, {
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
