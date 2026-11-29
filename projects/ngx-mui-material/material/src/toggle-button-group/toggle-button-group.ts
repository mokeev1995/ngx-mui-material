import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  forwardRef,
  input,
  model,
  output,
} from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import ToggleButtonGroup, { type ToggleButtonGroupProps } from '@mui/material/ToggleButtonGroup';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import {
  TOGGLE_BUTTON_GROUP,
  TOGGLE_BUTTON_GROUP_ITEM,
  type GroupItems,
} from '../internal/group-position';

/**
 * MUI `ToggleButtonGroup`, a form control: bind `[(value)]`, `formControlName`, `ngModel` or
 * `[formField]`. With `exclusive` the value is the selected button's `value` (or `null`), otherwise
 * the array of selected values. Nested `mui-toggle-button`s get their position from the group.
 *
 * @see https://mui.com/material-ui/react-toggle-button/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-toggle-button-group',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiToggleButtonGroup),
    { provide: TOGGLE_BUTTON_GROUP, useExisting: forwardRef(() => MuiToggleButtonGroup) },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiToggleButtonGroup
  implements FormValueControl<ToggleButtonGroupProps['value']>, GroupItems
{
  /** MUI `classes` prop. */
  readonly classes = input<ToggleButtonGroupProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ToggleButtonGroupProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<ToggleButtonGroupProps['color']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `exclusive` prop. */
  readonly exclusive = input<ToggleButtonGroupProps['exclusive']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<ToggleButtonGroupProps['fullWidth']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<ToggleButtonGroupProps['orientation']>();
  /** MUI `size` prop. */
  readonly size = input<ToggleButtonGroupProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<ToggleButtonGroupProps['sx']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<ToggleButtonGroupProps['value']>();

  // Signal Forms contract (set by [formField]; PLAN §1.6)
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly readonly = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly required = input(false);
  readonly touch = output();

  /** The nested toggle buttons, in template order. @internal */
  readonly items = contentChildren(TOGGLE_BUTTON_GROUP_ITEM, { descendants: true });

  private readonly field = injectMuiFieldState(this);

  readonly react = injectReactComponent(ToggleButtonGroup, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors', 'required'],
    outputs: {
      valueChange: { prop: 'onChange', map: ɵsecondArgument },
      touch: 'onBlur',
    },
    props: () => ({
      disabled: this.field.disabled(),
    }),
  });
}
