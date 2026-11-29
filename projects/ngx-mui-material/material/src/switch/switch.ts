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
import Switch, { type SwitchProps } from '@mui/material/Switch';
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
 * MUI `Switch`.
 *
 * @see https://mui.com/material-ui/react-switch/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude defaultChecked — uncontrolled default of the "checked" model
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-switch',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [
    provideMuiValueHost(() => MuiSwitch),
    { provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSwitch {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<SwitchProps['autoFocus']>();
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<SwitchProps['centerRipple']>();
  /** MUI `checkedIcon` prop. */
  readonly checkedIcon = input<SwitchProps['checkedIcon']>();
  /** MUI `classes` prop. */
  readonly classes = input<SwitchProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SwitchProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<SwitchProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<SwitchProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input(false);
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<SwitchProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<SwitchProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<SwitchProps['disableTouchRipple']>();
  /** MUI `edge` prop. */
  readonly edge = input<SwitchProps['edge']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<SwitchProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<SwitchProps['focusVisibleClassName']>();
  /** MUI `icon` prop. */
  readonly icon = input<SwitchProps['icon']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<SwitchProps['LinkComponent']>();
  /** MUI `name` prop. */
  readonly name = input('');
  /** MUI `readOnly` prop. */
  readonly readOnly = input<SwitchProps['readOnly']>();
  /** MUI `required` prop. */
  readonly required = input(false);
  /** MUI `size` prop. */
  readonly size = input<SwitchProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps: InputSignal<SwitchProps['slotProps']> = input<SwitchProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<SwitchProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<SwitchProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<SwitchProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<SwitchProps['type']>();
  /** MUI `value` prop. */
  readonly value = input<SwitchProps['value']>();
  /** MUI `checked`, two-way: `[(checked)]`. */
  readonly checked = model(false);
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<SwitchProps['onFocusVisible']>>[0]>();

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

  readonly child = ɵcollectableChild(FORM_CONTROL_LABEL_COLLECTOR, Switch, {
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
