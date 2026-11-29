import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  type InputSignal,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { type RadioProps } from '@mui/material/Radio';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
  ɵcollectableChild,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { RadioInGroup, toggleFieldProps } from '../internal/toggle-input';
import { FORM_CONTROL_LABEL_COLLECTOR } from '../form-control-label/form-control-label';

/**
 * MUI `Radio`.
 *
 * @see https://mui.com/material-ui/react-radio/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude defaultChecked — uncontrolled default of the "checked" model
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-radio',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiRadio {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<RadioProps['autoFocus']>();
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<RadioProps['centerRipple']>();
  /** MUI `checkedIcon` prop. */
  readonly checkedIcon = input<RadioProps['checkedIcon']>();
  /** MUI `classes` prop. */
  readonly classes = input<RadioProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<RadioProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<RadioProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<RadioProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<RadioProps['disabled']>();
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<RadioProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<RadioProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<RadioProps['disableTouchRipple']>();
  /** MUI `edge` prop. */
  readonly edge = input<RadioProps['edge']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<RadioProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<RadioProps['focusVisibleClassName']>();
  /** MUI `icon` prop. */
  readonly icon = input<RadioProps['icon']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<RadioProps['LinkComponent']>();
  /** MUI `name` prop. */
  readonly name = input<RadioProps['name']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<RadioProps['readOnly']>();
  /** MUI `required` prop. */
  readonly required = input<RadioProps['required']>();
  /** MUI `size` prop. */
  readonly size = input<RadioProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps: InputSignal<RadioProps['slotProps']> = input<RadioProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<RadioProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<RadioProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<RadioProps['TouchRippleProps']>();
  /** MUI `value` prop. */
  readonly value = input<RadioProps['value']>();
  /**
   * MUI `checked`. Inside a `mui-radio-group` leave it unset: the group's value decides. Alone, it
   * works two-way: `[(checked)]`.
   */
  readonly checked = input<RadioProps['checked']>();
  /** The user chose the radio (`[(checked)]` with `checked`). */
  readonly checkedChange = output<boolean>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<RadioProps['onFocusVisible']>>[0]>();

  private readonly attributes = inject(MuiDomAttributes, { self: true });
  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(FORM_CONTROL_LABEL_COLLECTOR, RadioInGroup, {
    outputs: {
      checkedChange: { prop: 'onChange', map: ɵsecondArgument },
    },
    content: () => this.content(),
    props: () =>
      toggleFieldProps(undefined, this.attributes.attributes(), {
        slotProps: this.slotProps(),
        readOnly: this.readOnly(),
        name: this.name() ?? '',
      }),
  });
}
