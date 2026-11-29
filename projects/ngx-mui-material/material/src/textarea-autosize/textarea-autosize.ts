import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import TextareaAutosize, { type TextareaAutosizeProps } from '@mui/material/TextareaAutosize';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
  ɵtargetValue,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TextareaAutosize`, a form control: bind `[(value)]`, `formControlName`, `ngModel` or
 * `[formField]`. `disabled`, `required` and `readonly` follow the form, `aria-invalid` shows the
 * error; it is touched on blur.
 *
 * @see https://mui.com/material-ui/react-textarea-autosize/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-textarea-autosize',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiTextareaAutosize)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTextareaAutosize implements FormValueControl<string> {
  /** MUI `maxRows` prop. */
  readonly maxRows = input<TextareaAutosizeProps['maxRows']>();
  /** MUI `minRows` prop. */
  readonly minRows = input<TextareaAutosizeProps['minRows']>();
  /** MUI `className` prop. */
  readonly className = input<TextareaAutosizeProps['className']>();
  /** Native `name` attribute. */
  readonly name = input('');
  /** Native `placeholder` attribute. */
  readonly placeholder = input<TextareaAutosizeProps['placeholder']>();
  /** The text, two-way: `[(value)]`. */
  readonly value = model('');

  // Signal Forms contract (set by [formField]; PLAN §1.6)
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly readonly = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly disabled = input(false);
  readonly required = input(false);
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);

  readonly react = injectReactComponent(TextareaAutosize, {
    exclude: [
      'touched',
      'dirty',
      'invalid',
      'pending',
      'readonly',
      'errors',
      'disabled',
      'required',
    ],
    outputs: {
      valueChange: { prop: 'onChange', map: ɵtargetValue },
      touch: 'onBlur',
    },
    props: () => ({
      name: this.name() || undefined,
      disabled: this.field.disabled(),
      required: this.field.required(),
      readOnly: this.field.readonly() || undefined,
      'aria-invalid': this.field.error() || undefined,
    }),
  });
}
