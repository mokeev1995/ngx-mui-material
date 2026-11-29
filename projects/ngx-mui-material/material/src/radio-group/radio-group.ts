import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { type RadioGroupProps } from '@mui/material/RadioGroup';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { RadioGroupWithDisabled } from '../internal/toggle-input';

/**
 * MUI `RadioGroup`.
 *
 * @see https://mui.com/material-ui/react-radio-group/
 *
 * @muiExclude defaultValue — uncontrolled default of the "value" model
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-radio-group',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiRadioGroup)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiRadioGroup implements FormValueControl<RadioGroupProps['value']> {
  /** MUI `classes` prop. */
  readonly classes = input<RadioGroupProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<RadioGroupProps['className']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `row` prop. */
  readonly row = input<RadioGroupProps['row']>();
  /** MUI `sx` prop. */
  readonly sx = input<RadioGroupProps['sx']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<RadioGroupProps['value']>('');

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

  readonly react = injectReactComponent(RadioGroupWithDisabled, {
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
      valueChange: { prop: 'onChange', map: ɵsecondArgument },
      touch: 'onBlur',
    },
    props: () => ({
      disabled: this.field.disabled() || undefined,
      name: this.name() || undefined,
    }),
  });
}
