import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import TimelineDot, { type TimelineDotProps } from '@mui/lab/TimelineDot';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TimelineDot`.
 *
 * @see https://mui.com/material-ui/react-timeline/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-timeline-dot',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimelineDot {
  /** MUI `classes` prop. */
  readonly classes = input<TimelineDotProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimelineDotProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<TimelineDotProps['color']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimelineDotProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<TimelineDotProps['variant']>();

  readonly react = injectReactComponent(TimelineDot);
}
