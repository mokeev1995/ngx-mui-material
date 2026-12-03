import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import Timeline, { type TimelineProps } from '@mui/lab/Timeline';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { TIMELINE_COLLECTOR } from '../internal/timeline-collector';
import { MuiTimelineItem } from '../timeline-item/timeline-item';

/**
 * MUI `Timeline`. Its `mui-timeline-item` children are rendered by the timeline (ADR 0004), so the
 * markup is `ul > li` and the `position` reaches the items as in MUI.
 *
 * @see https://mui.com/material-ui/react-timeline/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-timeline',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(TIMELINE_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimeline {
  /** MUI `classes` prop. */
  readonly classes = input<TimelineProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimelineProps['className']>();
  /** MUI `position` prop. */
  readonly position = input<TimelineProps['position']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimelineProps['sx']>();

  private readonly collector = ɵinjectCollector(TIMELINE_COLLECTOR);

  private readonly items = contentChildren(MuiTimelineItem, { descendants: true });

  readonly react = injectReactComponent(Timeline, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
