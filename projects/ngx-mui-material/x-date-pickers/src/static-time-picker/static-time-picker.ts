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
import { StaticTimePicker, type StaticTimePickerProps } from '@mui/x-date-pickers/StaticTimePicker';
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

/**
 * MUI `StaticTimePicker`.
 *
 * @see https://mui.com/x/react-date-pickers/StaticTimePicker/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 */
@Component({
  selector: 'mui-static-time-picker',
  template: '',
  host: { style: 'display: contents', '(focusout)': 'touch.emit()' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiStaticTimePicker),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStaticTimePicker implements FormValueControl<StaticTimePickerProps['value']> {
  /** MUI `ampm` prop. */
  readonly ampm = input<StaticTimePickerProps['ampm']>();
  /** MUI `ampmInClock` prop. */
  readonly ampmInClock = input<StaticTimePickerProps['ampmInClock']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<StaticTimePickerProps['autoFocus']>();
  /** MUI `className` prop. */
  readonly className = input<StaticTimePickerProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFuture` prop. */
  readonly disableFuture = input<StaticTimePickerProps['disableFuture']>();
  /** MUI `disableIgnoringDatePartForTimeValidation` prop. */
  readonly disableIgnoringDatePartForTimeValidation =
    input<StaticTimePickerProps['disableIgnoringDatePartForTimeValidation']>();
  /** MUI `disablePast` prop. */
  readonly disablePast = input<StaticTimePickerProps['disablePast']>();
  /** MUI `displayStaticWrapperAs` prop. */
  readonly displayStaticWrapperAs = input<StaticTimePickerProps['displayStaticWrapperAs']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<StaticTimePickerProps['localeText']>();
  /** MUI `maxTime` prop. */
  readonly maxTime = input<StaticTimePickerProps['maxTime']>();
  /** MUI `minTime` prop. */
  readonly minTime = input<StaticTimePickerProps['minTime']>();
  /** MUI `minutesStep` prop. */
  readonly minutesStep = input<StaticTimePickerProps['minutesStep']>();
  /** MUI `openTo` prop. */
  readonly openTo = input<StaticTimePickerProps['openTo']>();
  /** MUI `orientation` prop. */
  readonly orientation: InputSignal<StaticTimePickerProps['orientation']> =
    input<StaticTimePickerProps['orientation']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<StaticTimePickerProps['readOnly']>();
  /** MUI `reduceAnimations` prop. */
  readonly reduceAnimations = input<StaticTimePickerProps['reduceAnimations']>();
  /** MUI `referenceDate` prop. */
  readonly referenceDate = input<StaticTimePickerProps['referenceDate']>();
  /** MUI `shouldDisableTime` prop. */
  readonly shouldDisableTime = input<StaticTimePickerProps['shouldDisableTime']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<StaticTimePickerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<StaticTimePickerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<StaticTimePickerProps['sx']>();
  /** MUI `timezone` prop. */
  readonly timezone = input<StaticTimePickerProps['timezone']>();
  /** MUI `viewRenderers` prop. */
  readonly viewRenderers: InputSignal<StaticTimePickerProps['viewRenderers']> =
    input<StaticTimePickerProps['viewRenderers']>();
  /** MUI `views` prop. */
  readonly views = input<StaticTimePickerProps['views']>();
  /** MUI `view`, two-way: `[(view)]`. */
  readonly view = model<StaticTimePickerProps['view']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<StaticTimePickerProps['value']>();
  /** MUI `onAccept`. */
  readonly accept = output<Parameters<NonNullable<StaticTimePickerProps['onAccept']>>[0]>();
  /** MUI `onCancel`. */
  readonly cancelled = output();
  /** MUI `onClose`. */
  readonly closed = output();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<StaticTimePickerProps['onError']>>[0]>();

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

  readonly react = injectReactComponent(StaticTimePicker, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: 'onChange',
      cancelled: 'onCancel',
      closed: 'onClose',
    },
    props: () => {
      const slotProps = this.slotProps();
      const attributes = Object.fromEntries(
        Object.entries(this.attributes.attributes()).filter(([, value]) => value !== undefined),
      );
      return {
        onError: (error) => {
          this.validation.report(error);
          this.errored.emit(error);
        },
        disabled: this.field.disabled(),
        readOnly: this.readOnly() || this.field.readonly() || undefined,
        slotProps: { ...slotProps, layout: { ...attributes, ...(slotProps?.layout as object) } },
      };
    },
  });
}
