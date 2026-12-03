import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Fade, { type FadeProps } from '@mui/material/Fade';
import { injectReactComponent } from 'ngx-react-interop';
import { transitionProps } from '../internal/transition-props';

/**
 * MUI `Fade`. The projected content sits in a block-level `<span>` that the transition styles.
 *
 * @see https://mui.com/material-ui/react-fade/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: the transition owns the content wrapper's style
 */
@Component({
  selector: 'mui-fade',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiFade {
  /** MUI `addEndListener` prop. */
  readonly addEndListener = input<FadeProps['addEndListener']>();
  /** MUI `appear` prop. */
  readonly appear = input<FadeProps['appear']>();
  /** MUI `disablePrefersReducedMotion` prop. */
  readonly disablePrefersReducedMotion = input<FadeProps['disablePrefersReducedMotion']>();
  /** MUI `easing` prop. */
  readonly easing = input<FadeProps['easing']>();
  /** MUI `enter` prop. */
  readonly enter = input<FadeProps['enter']>();
  /** MUI `exit` prop. */
  readonly exit = input<FadeProps['exit']>();
  /** MUI `in` prop. */
  readonly in = input<FadeProps['in']>();
  /** MUI `mountOnEnter` prop. */
  readonly mountOnEnter = input<FadeProps['mountOnEnter']>();
  /** MUI `timeout` prop. */
  readonly timeout = input<FadeProps['timeout']>();
  /** MUI `unmountOnExit` prop. */
  readonly unmountOnExit = input<FadeProps['unmountOnExit']>();
  /** MUI `onEnter`. */
  readonly enterStart = output<Parameters<NonNullable<FadeProps['onEnter']>>[0]>();
  /** MUI `onEntered`. */
  readonly entered = output<Parameters<NonNullable<FadeProps['onEntered']>>[0]>();
  /** MUI `onEntering`. */
  readonly entering = output<Parameters<NonNullable<FadeProps['onEntering']>>[0]>();
  /** MUI `onExit`. */
  readonly exitStart = output<Parameters<NonNullable<FadeProps['onExit']>>[0]>();
  /** MUI `onExited`. */
  readonly exited = output<Parameters<NonNullable<FadeProps['onExited']>>[0]>();
  /** MUI `onExiting`. */
  readonly exiting = output<Parameters<NonNullable<FadeProps['onExiting']>>[0]>();

  readonly react = injectReactComponent(Fade, {
    props: transitionProps,
    outputs: {
      enterStart: 'onEnter',
      exitStart: 'onExit',
    },
  });
}
