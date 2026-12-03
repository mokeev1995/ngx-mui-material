import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Slide, { type SlideProps } from '@mui/material/Slide';
import { injectReactComponent } from 'ngx-react-interop';
import { transitionProps } from '../internal/transition-props';

/**
 * MUI `Slide`. The projected content sits in a block-level `<span>` that the transition styles.
 *
 * @see https://mui.com/material-ui/react-slide/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: the transition owns the content wrapper's style
 */
@Component({
  selector: 'mui-slide',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSlide {
  /** MUI `addEndListener` prop. */
  readonly addEndListener = input<SlideProps['addEndListener']>();
  /** MUI `appear` prop. */
  readonly appear = input<SlideProps['appear']>();
  /** MUI `container` prop. */
  readonly container = input<SlideProps['container']>();
  /** MUI `direction` prop. */
  readonly direction = input<SlideProps['direction']>();
  /** MUI `disablePrefersReducedMotion` prop. */
  readonly disablePrefersReducedMotion = input<SlideProps['disablePrefersReducedMotion']>();
  /** MUI `easing` prop. */
  readonly easing = input<SlideProps['easing']>();
  /** MUI `enter` prop. */
  readonly enter = input<SlideProps['enter']>();
  /** MUI `exit` prop. */
  readonly exit = input<SlideProps['exit']>();
  /** MUI `in` prop. */
  readonly in = input<SlideProps['in']>();
  /** MUI `mountOnEnter` prop. */
  readonly mountOnEnter = input<SlideProps['mountOnEnter']>();
  /** MUI `timeout` prop. */
  readonly timeout = input<SlideProps['timeout']>();
  /** MUI `unmountOnExit` prop. */
  readonly unmountOnExit = input<SlideProps['unmountOnExit']>();
  /** MUI `onEnter`. */
  readonly enterStart = output<Parameters<NonNullable<SlideProps['onEnter']>>[0]>();
  /** MUI `onEntered`. */
  readonly entered = output<Parameters<NonNullable<SlideProps['onEntered']>>[0]>();
  /** MUI `onEntering`. */
  readonly entering = output<Parameters<NonNullable<SlideProps['onEntering']>>[0]>();
  /** MUI `onExit`. */
  readonly exitStart = output<Parameters<NonNullable<SlideProps['onExit']>>[0]>();
  /** MUI `onExited`. */
  readonly exited = output<Parameters<NonNullable<SlideProps['onExited']>>[0]>();
  /** MUI `onExiting`. */
  readonly exiting = output<Parameters<NonNullable<SlideProps['onExiting']>>[0]>();

  readonly react = injectReactComponent(Slide, {
    props: transitionProps,
    outputs: {
      enterStart: 'onEnter',
      exitStart: 'onExit',
    },
  });
}
