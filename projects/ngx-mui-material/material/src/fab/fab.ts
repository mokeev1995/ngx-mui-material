import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Fab, { type FabProps } from '@mui/material/Fab';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Fab`.
 *
 * @see https://mui.com/material-ui/react-floating-action-button/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-fab',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiFab {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<FabProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<FabProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<FabProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<FabProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<FabProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<FabProps['disabled']>();
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<FabProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<FabProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<FabProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<FabProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<FabProps['focusVisibleClassName']>();
  /** MUI `href` prop. */
  readonly href = input<FabProps['href']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<FabProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<FabProps['nativeButton']>();
  /** MUI `size` prop. */
  readonly size = input<FabProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<FabProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<FabProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<FabProps['type']>();
  /** MUI `variant` prop. */
  readonly variant = input<FabProps['variant']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<FabProps['onFocusVisible']>>[0]>();

  readonly react = injectReactComponent(Fab);
}
