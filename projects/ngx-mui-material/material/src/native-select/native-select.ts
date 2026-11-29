import {
  ChangeDetectionStrategy,
  Component,
  type InputSignal,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import NativeSelect, { type NativeSelectProps } from '@mui/material/NativeSelect';
import { createElement } from 'react';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
  ɵtargetValue,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { inputFieldProps } from '../internal/text-input';

/** One `<option>` of {@link MuiNativeSelect}. */
export interface MuiNativeOption {
  /** The value the select gets when the option is chosen. */
  readonly value: string | number;
  /** The text of the option. */
  readonly label: string;
  /** Whether the option cannot be chosen. */
  readonly disabled?: boolean;
}

/**
 * MUI `NativeSelect` (a native `<select>`), a form control: bind `[(value)]`, `formControlName`,
 * `ngModel` or `[formField]`. The options come as data (`options`), because a native `<select>` takes
 * only real `<option>` elements. Error, `required`, `disabled` and `readonly` follow the form; it is
 * touched on blur. `id`, `aria-*` and `tabindex` of the host go to the native `<select>`.
 *
 * @see https://mui.com/material-ui/react-native-select/
 *
 * @muiExclude aria-describedby — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-label — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude children — the `options` input renders the `<option>` elements
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude inputRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude onBlur — native DOM event: bind (blur) on the host
 * @muiExclude onFocus — native DOM event: bind (focus) on the host
 * @muiExclude onInvalid — native DOM event: bind (invalid) on the host
 * @muiExclude onKeyDown — native DOM event: bind (keydown) on the host
 * @muiExclude onKeyUp — native DOM event: bind (keyup) on the host
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-native-select',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiNativeSelect),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiNativeSelect implements FormValueControl<string | number> {
  /** MUI `autoComplete` prop. */
  readonly autoComplete = input<NativeSelectProps['autoComplete']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<NativeSelectProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<NativeSelectProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<NativeSelectProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<NativeSelectProps['color']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableInjectingGlobalStyles` prop. */
  readonly disableInjectingGlobalStyles =
    input<NativeSelectProps['disableInjectingGlobalStyles']>();
  /** MUI `disableUnderline` prop. */
  readonly disableUnderline = input<NativeSelectProps['disableUnderline']>();
  /** MUI `endAdornment` prop. */
  readonly endAdornment = input<NativeSelectProps['endAdornment']>();
  /** MUI `error` prop. */
  readonly error = input<NativeSelectProps['error']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<NativeSelectProps['fullWidth']>();
  /** MUI `IconComponent` prop. */
  readonly IconComponent = input<NativeSelectProps['IconComponent']>();
  /** MUI `input` prop. */
  readonly input = input<NativeSelectProps['input']>();
  /** MUI `inputComponent` prop. */
  readonly inputComponent = input<NativeSelectProps['inputComponent']>();
  /** MUI `inputProps` prop. */
  readonly inputProps: InputSignal<NativeSelectProps['inputProps']> =
    input<NativeSelectProps['inputProps']>();
  /** MUI `margin` prop. */
  readonly margin = input<NativeSelectProps['margin']>();
  /** MUI `maxRows` prop. */
  readonly maxRows = input<NativeSelectProps['maxRows']>();
  /** MUI `minRows` prop. */
  readonly minRows = input<NativeSelectProps['minRows']>();
  /** MUI `multiline` prop. */
  readonly multiline = input<NativeSelectProps['multiline']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `notched` prop. */
  readonly notched = input<NativeSelectProps['notched']>();
  /** MUI `placeholder` prop. */
  readonly placeholder = input<NativeSelectProps['placeholder']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<NativeSelectProps['readOnly']>();
  /** MUI `renderSuffix` prop. */
  readonly renderSuffix = input<NativeSelectProps['renderSuffix']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `rows` prop. */
  readonly rows = input<NativeSelectProps['rows']>();
  /** MUI `size` prop. */
  readonly size = input<NativeSelectProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<NativeSelectProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<NativeSelectProps['slots']>();
  /** MUI `startAdornment` prop. */
  readonly startAdornment = input<NativeSelectProps['startAdornment']>();
  /** MUI `sx` prop. */
  readonly sx = input<NativeSelectProps['sx']>();
  /** MUI `type` prop. */
  readonly type = input<NativeSelectProps['type']>();
  /** MUI `variant` prop. */
  readonly variant = input<NativeSelectProps['variant']>();
  /** The `<option>`s of the select. */
  readonly options = input<readonly MuiNativeOption[]>([]);
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<string | number>('');

  // Signal Forms contract (set by [formField]; PLAN §1.6)
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly readonly = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);
  private readonly attributes = inject(MuiDomAttributes, { self: true });

  readonly react = injectReactComponent(NativeSelect, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors'],
    outputs: {
      valueChange: {
        prop: 'onChange',
        // The DOM gives a string: return the option's own value (it may be a number).
        map: (event: { target: { value: string } }) => {
          const text = ɵtargetValue(event);
          return this.options().find((option) => String(option.value) === text)?.value ?? text;
        },
      },
      touch: 'onBlur',
    },
    props: () => ({
      ...inputFieldProps(this.field, this.attributes.attributes(), {
        inputProps: this.inputProps(),
        readOnly: this.readOnly(),
        error: this.error(),
        name: this.name(),
      }),
      children: this.options().map((option) =>
        createElement(
          'option',
          { key: option.value, value: option.value, disabled: option.disabled },
          option.label,
        ),
      ),
    }),
  });
}
