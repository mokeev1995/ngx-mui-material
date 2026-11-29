import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import IconButton, { type IconButtonProps } from '@mui/material/IconButton';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `IconButton`.
 *
 * @see https://mui.com/material-ui/react-icon-button/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-icon-button',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiIconButton {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<IconButtonProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<IconButtonProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<IconButtonProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<IconButtonProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<IconButtonProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<IconButtonProps['disabled']>();
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<IconButtonProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<IconButtonProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<IconButtonProps['disableTouchRipple']>();
  /** MUI `edge` prop. */
  readonly edge = input<IconButtonProps['edge']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<IconButtonProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<IconButtonProps['focusVisibleClassName']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<IconButtonProps['LinkComponent']>();
  /** MUI `loading` prop. */
  readonly loading = input<IconButtonProps['loading']>();
  /** MUI `loadingIndicator` prop. */
  readonly loadingIndicator = input<IconButtonProps['loadingIndicator']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<IconButtonProps['nativeButton']>();
  /** MUI `size` prop. */
  readonly size = input<IconButtonProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<IconButtonProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<IconButtonProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<IconButtonProps['type']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<IconButtonProps['onFocusVisible']>>[0]>();

  readonly react = injectReactComponent(IconButton);
}
