import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Collapse, { type CollapseProps } from '@mui/material/Collapse';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Collapse`: expands and collapses its content (height, or width with `orientation="horizontal"`); `in` is the state.
 *
 * @see https://mui.com/material-ui/react-collapse/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-collapse',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCollapse {
  /** MUI `addEndListener` prop. */
  readonly addEndListener = input<CollapseProps['addEndListener']>();
  /** MUI `appear` prop. */
  readonly appear = input<CollapseProps['appear']>();
  /** MUI `classes` prop. */
  readonly classes = input<CollapseProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CollapseProps['className']>();
  /** MUI `collapsedSize` prop. */
  readonly collapsedSize = input<CollapseProps['collapsedSize']>();
  /** MUI `component` prop. */
  readonly component = input<CollapseProps['component']>();
  /** MUI `disablePrefersReducedMotion` prop. */
  readonly disablePrefersReducedMotion = input<CollapseProps['disablePrefersReducedMotion']>();
  /** MUI `easing` prop. */
  readonly easing = input<CollapseProps['easing']>();
  /** MUI `enter` prop. */
  readonly enter = input<CollapseProps['enter']>();
  /** MUI `exit` prop. */
  readonly exit = input<CollapseProps['exit']>();
  /** MUI `in` prop. */
  readonly in = input<CollapseProps['in']>();
  /** MUI `mountOnEnter` prop. */
  readonly mountOnEnter = input<CollapseProps['mountOnEnter']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<CollapseProps['orientation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<CollapseProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<CollapseProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<CollapseProps['sx']>();
  /** MUI `timeout` prop. */
  readonly timeout = input<CollapseProps['timeout']>();
  /** MUI `unmountOnExit` prop. */
  readonly unmountOnExit = input<CollapseProps['unmountOnExit']>();
  /** MUI `onEnter`. */
  readonly enterStart = output<Parameters<NonNullable<CollapseProps['onEnter']>>[0]>();
  /** MUI `onEntered`. */
  readonly entered = output<Parameters<NonNullable<CollapseProps['onEntered']>>[0]>();
  /** MUI `onEntering`. */
  readonly entering = output<Parameters<NonNullable<CollapseProps['onEntering']>>[0]>();
  /** MUI `onExit`. */
  readonly exitStart = output<Parameters<NonNullable<CollapseProps['onExit']>>[0]>();
  /** MUI `onExited`. */
  readonly exited = output<Parameters<NonNullable<CollapseProps['onExited']>>[0]>();
  /** MUI `onExiting`. */
  readonly exiting = output<Parameters<NonNullable<CollapseProps['onExiting']>>[0]>();

  readonly react = injectReactComponent(Collapse, {
    outputs: {
      enterStart: 'onEnter',
      exitStart: 'onExit',
    },
  });
}
