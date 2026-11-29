import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import ButtonBase, { type ButtonBaseProps } from '@mui/material/ButtonBase';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ButtonBase`.
 *
 * @see https://mui.com/material-ui/react-button-base/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-button-base',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiButtonBase {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<ButtonBaseProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<ButtonBaseProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ButtonBaseProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<ButtonBaseProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ButtonBaseProps['disabled']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<ButtonBaseProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<ButtonBaseProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<ButtonBaseProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<ButtonBaseProps['focusVisibleClassName']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<ButtonBaseProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<ButtonBaseProps['nativeButton']>();
  /** MUI `sx` prop. */
  readonly sx = input<ButtonBaseProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<ButtonBaseProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<ButtonBaseProps['type']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<ButtonBaseProps['onFocusVisible']>>[0]>();

  readonly react = injectReactComponent(ButtonBase);
}
