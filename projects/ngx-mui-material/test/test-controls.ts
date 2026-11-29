import { ChangeDetectionStrategy, Component, inject, input, model, output } from '@angular/core';
import type {
  FormCheckboxControl,
  FormValueControl,
  ValidationError,
} from '@angular/forms/signals';
import Checkbox from '@mui/material/Checkbox';
import TextField, { type TextFieldProps } from '@mui/material/TextField';
import { injectReactComponent } from 'ngx-react-interop';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
} from '../src/lib/attributes/mui-dom-attributes';
import { injectMuiFieldState } from '../src/lib/forms/field-state';
import { MuiFormControlBinding } from '../src/lib/forms/mui-form-control-binding';
import { provideMuiValueHost } from '../src/lib/forms/value-host';
import { ɵtargetChecked, ɵtargetValue } from '../src/lib/internal/output-values';

/**
 * A text control built only from the core form primitives, the way `/material` controls are
 * (PLAN §1.6). Used to test the primitives.
 */
@Component({
  selector: 'test-text-field',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => TestTextField),
    // MUI TextField puts aria-* on its root <div>: route the attributes to the <input>.
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestTextField implements FormValueControl<string> {
  readonly value = model('');
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly name = input('');
  readonly label = input<TextFieldProps['label']>();
  readonly error = input<boolean>();
  readonly helperText = input<TextFieldProps['helperText']>();
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);
  private readonly dom = inject(MuiDomAttributes);
  readonly react = injectReactComponent(TextField, {
    exclude: [
      'touched',
      'dirty',
      'invalid',
      'pending',
      'errors',
      'readonly',
      'error',
      'helperText',
    ],
    outputs: { valueChange: { prop: 'onChange', map: ɵtargetValue }, touch: 'onBlur' },
    props: () => {
      const { id, ...attributes } = this.dom.attributes();
      return {
        id,
        disabled: this.field.disabled(),
        required: this.field.required(),
        error: this.field.error(),
        helperText: this.field.helperText(),
        slotProps: {
          htmlInput: {
            ...attributes,
            readOnly: this.field.readonly(),
            'aria-busy': this.field.pending() || undefined,
          },
        },
      };
    },
  });
}

/** A checkbox control (`FormCheckboxControl`) built from the core form primitives. */
@Component({
  selector: 'test-checkbox',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => TestCheckbox)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestCheckbox implements FormCheckboxControl {
  readonly checked = model(false);
  readonly touched = input(false);
  readonly disabled = input(false);
  readonly required = input(false);
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);
  readonly react = injectReactComponent(Checkbox, {
    exclude: ['touched'],
    outputs: { checkedChange: { prop: 'onChange', map: ɵtargetChecked }, touch: 'onBlur' },
    props: () => ({ disabled: this.field.disabled(), required: this.field.required() }),
  });
}
