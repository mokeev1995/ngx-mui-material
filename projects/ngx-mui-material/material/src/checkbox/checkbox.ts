import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  type InputSignal,
  inject,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import type { ValidationError } from '@angular/forms/signals';
import Checkbox, { type CheckboxProps } from '@mui/material/Checkbox';
import {
  MUI_DOM_ATTRIBUTES,
  MuiFormControlBinding,
  injectMuiFieldState,
  provideMuiValueHost,
  MuiDomAttributes,
  MUI_MANUAL_DOM_ATTRIBUTES,
  ɵcollectableChild,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { toggleFieldProps } from '../internal/toggle-input';
import { FORM_CONTROL_LABEL_COLLECTOR } from '../form-control-label/form-control-label';

/**
 * MUI `Checkbox`.
 *
 * @see https://mui.com/material-ui/react-checkbox/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude defaultChecked — uncontrolled default of the "checked" model
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-checkbox',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiCheckbox),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCheckbox {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<CheckboxProps['autoFocus']>();
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<CheckboxProps['centerRipple']>();
  /** MUI `checkedIcon` prop. */
  readonly checkedIcon = input<CheckboxProps['checkedIcon']>();
  /** MUI `classes` prop. */
  readonly classes = input<CheckboxProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CheckboxProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<CheckboxProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<CheckboxProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<CheckboxProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<CheckboxProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<CheckboxProps['disableTouchRipple']>();
  /** MUI `edge` prop. */
  readonly edge = input<CheckboxProps['edge']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<CheckboxProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<CheckboxProps['focusVisibleClassName']>();
  /** MUI `icon` prop. */
  readonly icon = input<CheckboxProps['icon']>();
  /** MUI `indeterminate` prop. */
  readonly indeterminate = input<CheckboxProps['indeterminate']>();
  /** MUI `indeterminateIcon` prop. */
  readonly indeterminateIcon = input<CheckboxProps['indeterminateIcon']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<CheckboxProps['LinkComponent']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `readOnly` prop. */
  readonly readOnly = input<CheckboxProps['readOnly']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `size` prop. */
  readonly size = input<CheckboxProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps: InputSignal<CheckboxProps['slotProps']> = input<CheckboxProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<CheckboxProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<CheckboxProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<CheckboxProps['TouchRippleProps']>();
  /** MUI `value` prop. */
  readonly value = input<CheckboxProps['value']>();
  /** MUI `checked`, two-way: `[(checked)]`. */
  readonly checked = model(false);
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<CheckboxProps['onFocusVisible']>>[0]>();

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
  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(FORM_CONTROL_LABEL_COLLECTOR, Checkbox, {
    exclude: ['touched', 'dirty', 'invalid', 'pending', 'readonly', 'errors'],
    outputs: {
      checkedChange: { prop: 'onChange', map: ɵsecondArgument },
      touch: 'onBlur',
    },
    content: () => this.content(),
    props: () =>
      toggleFieldProps(this.field, this.attributes.attributes(), {
        slotProps: this.slotProps(),
        readOnly: this.readOnly(),
        name: this.name(),
      }),
  });
}
