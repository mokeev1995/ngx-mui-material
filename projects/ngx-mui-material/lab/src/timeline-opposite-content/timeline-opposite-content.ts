import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import TimelineOppositeContent, {
  type TimelineOppositeContentProps,
} from '@mui/lab/TimelineOppositeContent';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { TIMELINE_ITEM_CHILD, TIMELINE_ITEM_COLLECTOR } from '../internal/timeline-collector';

/**
 * MUI `TimelineOppositeContent`.
 *
 * @see https://mui.com/material-ui/react-timeline/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-timeline-opposite-content',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: TIMELINE_ITEM_CHILD, useExisting: MuiTimelineOppositeContent }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimelineOppositeContent {
  /** MUI `align` prop. */
  readonly align = input<TimelineOppositeContentProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<TimelineOppositeContentProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimelineOppositeContentProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<TimelineOppositeContentProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<TimelineOppositeContentProps['component']>();
  /** MUI `gutterBottom` prop. */
  readonly gutterBottom = input<TimelineOppositeContentProps['gutterBottom']>();
  /** MUI `noWrap` prop. */
  readonly noWrap = input<TimelineOppositeContentProps['noWrap']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimelineOppositeContentProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<TimelineOppositeContentProps['variant']>();
  /** MUI `variantMapping` prop. */
  readonly variantMapping = input<TimelineOppositeContentProps['variantMapping']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(TIMELINE_ITEM_COLLECTOR, TimelineOppositeContent, {
    content: () => this.content(),
  });
}
