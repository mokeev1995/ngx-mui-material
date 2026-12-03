import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Zoom, { type ZoomProps } from '@mui/material/Zoom';
import { injectReactComponent } from 'ngx-react-interop';
import { transitionProps } from '../internal/transition-props';

/**
 * MUI `Zoom`. The projected content sits in a block-level `<span>` that the transition styles.
 *
 * @see https://mui.com/material-ui/react-zoom/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: the transition owns the content wrapper's style
 */
@Component({
  selector: 'mui-zoom',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiZoom {
  /** MUI `addEndListener` prop. */
  readonly addEndListener = input<ZoomProps['addEndListener']>();
  /** MUI `appear` prop. */
  readonly appear = input<ZoomProps['appear']>();
  /** MUI `disablePrefersReducedMotion` prop. */
  readonly disablePrefersReducedMotion = input<ZoomProps['disablePrefersReducedMotion']>();
  /** MUI `easing` prop. */
  readonly easing = input<ZoomProps['easing']>();
  /** MUI `enter` prop. */
  readonly enter = input<ZoomProps['enter']>();
  /** MUI `exit` prop. */
  readonly exit = input<ZoomProps['exit']>();
  /** MUI `in` prop. */
  readonly in = input<ZoomProps['in']>();
  /** MUI `mountOnEnter` prop. */
  readonly mountOnEnter = input<ZoomProps['mountOnEnter']>();
  /** MUI `timeout` prop. */
  readonly timeout = input<ZoomProps['timeout']>();
  /** MUI `unmountOnExit` prop. */
  readonly unmountOnExit = input<ZoomProps['unmountOnExit']>();
  /** MUI `onEnter`. */
  readonly enterStart = output<Parameters<NonNullable<ZoomProps['onEnter']>>[0]>();
  /** MUI `onEntered`. */
  readonly entered = output<Parameters<NonNullable<ZoomProps['onEntered']>>[0]>();
  /** MUI `onEntering`. */
  readonly entering = output<Parameters<NonNullable<ZoomProps['onEntering']>>[0]>();
  /** MUI `onExit`. */
  readonly exitStart = output<Parameters<NonNullable<ZoomProps['onExit']>>[0]>();
  /** MUI `onExited`. */
  readonly exited = output<Parameters<NonNullable<ZoomProps['onExited']>>[0]>();
  /** MUI `onExiting`. */
  readonly exiting = output<Parameters<NonNullable<ZoomProps['onExiting']>>[0]>();

  readonly react = injectReactComponent(Zoom, {
    props: transitionProps,
    outputs: {
      enterStart: 'onEnter',
      exitStart: 'onExit',
    },
  });
}
