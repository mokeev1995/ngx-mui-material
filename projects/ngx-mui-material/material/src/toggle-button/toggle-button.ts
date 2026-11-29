import {
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  inject,
  input,
  output,
} from '@angular/core';
import ToggleButton, { type ToggleButtonProps } from '@mui/material/ToggleButton';
import { toggleButtonGroupClasses } from '@mui/material/ToggleButtonGroup';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import {
  TOGGLE_BUTTON_GROUP,
  TOGGLE_BUTTON_GROUP_ITEM,
  injectGroupPosition,
  joinClasses,
} from '../internal/group-position';

/**
 * MUI `ToggleButton`. `value` identifies the button. Inside `mui-toggle-button-group` the group
 * decides `selected` and handles changes (bind the group's `[(value)]`); on its own, set
 * `[selected]` and toggle it on `(changed)`.
 *
 * @see https://mui.com/material-ui/react-toggle-button/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude onClick — native DOM event: bind (click) on the host
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-toggle-button',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    { provide: TOGGLE_BUTTON_GROUP_ITEM, useExisting: forwardRef(() => MuiToggleButton) },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiToggleButton {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<ToggleButtonProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<ToggleButtonProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ToggleButtonProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<ToggleButtonProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<ToggleButtonProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ToggleButtonProps['disabled']>();
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<ToggleButtonProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<ToggleButtonProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<ToggleButtonProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<ToggleButtonProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<ToggleButtonProps['focusVisibleClassName']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<ToggleButtonProps['fullWidth']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<ToggleButtonProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<ToggleButtonProps['nativeButton']>();
  /** MUI `selected` prop. */
  readonly selected = input<ToggleButtonProps['selected']>();
  /** MUI `size` prop. */
  readonly size = input<ToggleButtonProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<ToggleButtonProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<ToggleButtonProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<ToggleButtonProps['type']>();
  /** MUI `value`: the value of this button in its group (required by MUI). */
  readonly value = input.required<ToggleButtonProps['value']>();
  /**
   * MUI `onChange`: emits this button's `value` when it is clicked. Only on its own: inside a
   * `mui-toggle-button-group` the group's `(valueChange)` reports changes.
   */
  readonly changed = output<ToggleButtonProps['value']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<ToggleButtonProps['onFocusVisible']>>[0]>();

  private readonly group = inject(TOGGLE_BUTTON_GROUP, { optional: true });
  private readonly position = injectGroupPosition(
    TOGGLE_BUTTON_GROUP,
    toggleButtonGroupClasses,
    this,
  );

  readonly react = injectReactComponent(ToggleButton, {
    outputs: { changed: { prop: 'onChange', map: ɵsecondArgument } },
    props: () => ({
      className: joinClasses(this.position(), this.className()),
      // In a group, MUI takes onChange from the group's context unless the button sets its own.
      ...(this.group ? { onChange: undefined } : {}),
    }),
  });
}
