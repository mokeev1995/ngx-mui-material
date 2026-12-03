import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import TimelineItem, { type TimelineItemProps } from '@mui/lab/TimelineItem';
import {
  MUI_DOM_ATTRIBUTES,
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import {
  TIMELINE_COLLECTOR,
  TIMELINE_ITEM_CHILD,
  TIMELINE_ITEM_COLLECTOR,
} from '../internal/timeline-collector';

/**
 * MUI `TimelineItem`. Its parts (`mui-timeline-separator`, `mui-timeline-content`,
 * `mui-timeline-opposite-content`) are rendered by the item (ADR 0004): MUI looks for the opposite
 * content among its React children.
 *
 * @see https://mui.com/material-ui/react-timeline/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-timeline-item',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(TIMELINE_ITEM_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimelineItem {
  /** MUI `classes` prop. */
  readonly classes = input<TimelineItemProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimelineItemProps['className']>();
  /** MUI `position` prop. */
  readonly position = input<TimelineItemProps['position']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimelineItemProps['sx']>();

  private readonly collector = ɵinjectCollector(TIMELINE_ITEM_COLLECTOR);

  private readonly parts = contentChildren(TIMELINE_ITEM_CHILD, { descendants: true });

  readonly child = ɵcollectableChild(TIMELINE_COLLECTOR, TimelineItem, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.parts().map((part) => part.child),
      ),
    }),
  });
}
