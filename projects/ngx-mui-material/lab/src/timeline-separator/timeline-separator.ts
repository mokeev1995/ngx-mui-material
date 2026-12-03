import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import TimelineSeparator, { type TimelineSeparatorProps } from '@mui/lab/TimelineSeparator';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { TIMELINE_ITEM_CHILD, TIMELINE_ITEM_COLLECTOR } from '../internal/timeline-collector';

/**
 * MUI `TimelineSeparator`.
 *
 * @see https://mui.com/material-ui/react-timeline/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-timeline-separator',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: TIMELINE_ITEM_CHILD, useExisting: MuiTimelineSeparator }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTimelineSeparator {
  /** MUI `classes` prop. */
  readonly classes = input<TimelineSeparatorProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TimelineSeparatorProps['className']>();
  /** MUI `sx` prop. */
  readonly sx = input<TimelineSeparatorProps['sx']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(TIMELINE_ITEM_COLLECTOR, TimelineSeparator, {
    content: () => this.content(),
  });
}
