import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { type OutlinedInputProps } from '@mui/material/OutlinedInput';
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
import { inputFieldProps, OutlinedInputWithPending } from '../internal/text-input';

/** `OutlinedInputProps['slots']`, spelled out: MUI does not export the slots type. */
type Slots = {
  [K in keyof NonNullable<OutlinedInputProps['slots']>]?: NonNullable<
    OutlinedInputProps['slots']
  >[K];
};

/**
 * MUI `OutlinedInput`, a form control: bind `[(value)]`, `formControlName`, `ngModel` or `[formField]`.
 * Error, required, `disabled`, `readonly` and a progress indicator while `pending` follow the form;
 * an explicit `error` wins. It is touched on blur. `id`, `aria-*`, `title` and `tabindex` of the host
 * go to the native `<input>`. Inside `mui-form-control` it also follows the parent's state.
 *
 * @see https://mui.com/material-ui/react-text-field/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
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
  selector: 'mui-outlined-input',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiOutlinedInput),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiOutlinedInput implements FormValueControl<string> {
  /** MUI `autoComplete` prop. */
  readonly autoComplete = input<OutlinedInputProps['autoComplete']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<OutlinedInputProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<OutlinedInputProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<OutlinedInputProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<OutlinedInputProps['color']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableInjectingGlobalStyles` prop. */
  readonly disableInjectingGlobalStyles =
    input<OutlinedInputProps['disableInjectingGlobalStyles']>();
  /** MUI `endAdornment` prop. */
  readonly endAdornment = input<OutlinedInputProps['endAdornment']>();
  /** MUI `error` prop. */
  readonly error = input<OutlinedInputProps['error']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<OutlinedInputProps['fullWidth']>();
  /** MUI `inputComponent` prop. */
  readonly inputComponent = input<OutlinedInputProps['inputComponent']>();
  /** MUI `inputProps` prop. */
  readonly inputProps = input<OutlinedInputProps['inputProps']>();
  /** MUI `label` prop. */
  readonly label = input<OutlinedInputProps['label']>();
  /** MUI `margin` prop. */
  readonly margin = input<OutlinedInputProps['margin']>();
  /** MUI `maxRows` prop. */
  readonly maxRows = input<OutlinedInputProps['maxRows']>();
  /** MUI `minRows` prop. */
  readonly minRows = input<OutlinedInputProps['minRows']>();
  /** MUI `multiline` prop. */
  readonly multiline = input<OutlinedInputProps['multiline']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `notched` prop. */
  readonly notched = input<OutlinedInputProps['notched']>();
  /** MUI `placeholder` prop. */
  readonly placeholder = input<OutlinedInputProps['placeholder']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<OutlinedInputProps['readOnly']>();
  /** MUI `renderSuffix` prop. */
  readonly renderSuffix = input<OutlinedInputProps['renderSuffix']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `rows` prop. */
  readonly rows = input<OutlinedInputProps['rows']>();
  /** MUI `size` prop. */
  readonly size = input<OutlinedInputProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<OutlinedInputProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<Slots>();
  /** MUI `startAdornment` prop. */
  readonly startAdornment = input<OutlinedInputProps['startAdornment']>();
  /** MUI `sx` prop. */
  readonly sx = input<OutlinedInputProps['sx']>();
  /** MUI `type` prop. */
  readonly type = input<OutlinedInputProps['type']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model('');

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

  readonly react = injectReactComponent(OutlinedInputWithPending, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors'],
    outputs: {
      valueChange: { prop: 'onChange', map: ɵtargetValue },
      touch: 'onBlur',
    },
    props: () =>
      inputFieldProps(this.field, this.attributes.attributes(), {
        inputProps: this.inputProps(),
        readOnly: this.readOnly(),
        error: this.error(),
        name: this.name(),
      }),
  });
}
