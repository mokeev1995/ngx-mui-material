import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import TimelineConnector, { type TimelineConnectorProps } from '@mui/lab/TimelineConnector';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TimelineConnector`.
 *
 * @see https://mui.com/material-ui/react-timeline/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-timeline-connector',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimelineConnector {
  /** MUI `classes` prop. */
  readonly classes = input<TimelineConnectorProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimelineConnectorProps['className']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimelineConnectorProps['sx']>();

  readonly react = injectReactComponent(TimelineConnector);
}
