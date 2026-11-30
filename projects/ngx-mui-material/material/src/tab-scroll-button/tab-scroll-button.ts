import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import TabScrollButton, { type TabScrollButtonProps } from '@mui/material/TabScrollButton';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TabScrollButton`: the arrow button of scrollable tabs, for custom `slots` of `mui-tabs`.
 *
 * @see https://mui.com/material-ui/react-tab-scroll-button/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-tab-scroll-button',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTabScrollButton {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<TabScrollButtonProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<TabScrollButtonProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TabScrollButtonProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TabScrollButtonProps['component']>();
  /** MUI `direction` prop. */
  readonly direction = input<TabScrollButtonProps['direction']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<TabScrollButtonProps['disabled']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<TabScrollButtonProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<TabScrollButtonProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<TabScrollButtonProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<TabScrollButtonProps['focusVisibleClassName']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<TabScrollButtonProps['LinkComponent']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<TabScrollButtonProps['orientation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TabScrollButtonProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TabScrollButtonProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TabScrollButtonProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<TabScrollButtonProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<TabScrollButtonProps['type']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible =
    output<Parameters<NonNullable<TabScrollButtonProps['onFocusVisible']>>[0]>();

  readonly react = injectReactComponent(TabScrollButton);
}
