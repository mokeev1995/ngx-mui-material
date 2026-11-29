import { ChangeDetectionStrategy, Component, forwardRef, input, output } from '@angular/core';
import Button, { type ButtonProps } from '@mui/material/Button';
import { buttonGroupClasses } from '@mui/material/ButtonGroup';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import {
  BUTTON_GROUP,
  BUTTON_GROUP_ITEM,
  injectGroupPosition,
  joinClasses,
} from '../internal/group-position';

/**
 * MUI `Button`. The content is the label; `<ng-template reactSlot="startIcon">` (or `endIcon`)
 * sets an icon. Inside `mui-button-group` the button takes the group's `variant`, `size` and
 * `color`, and its position in the group.
 *
 * @see https://mui.com/material-ui/react-button/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-button',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: BUTTON_GROUP_ITEM, useExisting: forwardRef(() => MuiButton) }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiButton {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<ButtonProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<ButtonProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ButtonProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<ButtonProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<ButtonProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ButtonProps['disabled']>();
  /** MUI `disableElevation` prop. */
  readonly disableElevation = input<ButtonProps['disableElevation']>();
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<ButtonProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<ButtonProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<ButtonProps['disableTouchRipple']>();
  /** MUI `endIcon` prop. */
  readonly endIcon = input<ButtonProps['endIcon']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<ButtonProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<ButtonProps['focusVisibleClassName']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<ButtonProps['fullWidth']>();
  /** MUI `href` prop. */
  readonly href = input<ButtonProps['href']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<ButtonProps['LinkComponent']>();
  /** MUI `loading` prop. */
  readonly loading = input<ButtonProps['loading']>();
  /** MUI `loadingIndicator` prop. */
  readonly loadingIndicator = input<ButtonProps['loadingIndicator']>();
  /** MUI `loadingPosition` prop. */
  readonly loadingPosition = input<ButtonProps['loadingPosition']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<ButtonProps['nativeButton']>();
  /** MUI `size` prop. */
  readonly size = input<ButtonProps['size']>();
  /** MUI `startIcon` prop. */
  readonly startIcon = input<ButtonProps['startIcon']>();
  /** MUI `sx` prop. */
  readonly sx = input<ButtonProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<ButtonProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<ButtonProps['type']>();
  /** MUI `variant` prop. */
  readonly variant = input<ButtonProps['variant']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<ButtonProps['onFocusVisible']>>[0]>();

  private readonly position = injectGroupPosition(BUTTON_GROUP, buttonGroupClasses, this);

  readonly react = injectReactComponent(Button, {
    props: () => ({ className: joinClasses(this.position(), this.className()) }),
  });
}
