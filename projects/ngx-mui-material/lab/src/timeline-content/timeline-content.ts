import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import TimelineContent, { type TimelineContentProps } from '@mui/lab/TimelineContent';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { TIMELINE_ITEM_CHILD, TIMELINE_ITEM_COLLECTOR } from '../internal/timeline-collector';

/**
 * MUI `TimelineContent`.
 *
 * @see https://mui.com/material-ui/react-timeline/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-timeline-content',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: TIMELINE_ITEM_CHILD, useExisting: MuiTimelineContent }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimelineContent {
  /** MUI `align` prop. */
  readonly align = input<TimelineContentProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<TimelineContentProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimelineContentProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<TimelineContentProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<TimelineContentProps['component']>();
  /** MUI `gutterBottom` prop. */
  readonly gutterBottom = input<TimelineContentProps['gutterBottom']>();
  /** MUI `noWrap` prop. */
  readonly noWrap = input<TimelineContentProps['noWrap']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimelineContentProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<TimelineContentProps['variant']>();
  /** MUI `variantMapping` prop. */
  readonly variantMapping = input<TimelineContentProps['variantMapping']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(TIMELINE_ITEM_COLLECTOR, TimelineContent, {
    content: () => this.content(),
  });
}
