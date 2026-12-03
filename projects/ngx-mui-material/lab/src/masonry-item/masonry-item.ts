import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import Box, { type BoxProps } from '@mui/material/Box';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { MASONRY_COLLECTOR } from '../internal/masonry-collector';

/**
 * An item of `mui-masonry`: a MUI `Box` (the lab has no item component) that the masonry lays out.
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-masonry-item',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMasonryItem {
  /** MUI `classes` prop. */
  readonly classes = input<BoxProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<BoxProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<BoxProps['component']>();
  /** MUI `sx` prop. */
  readonly sx = input<BoxProps['sx']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(MASONRY_COLLECTOR, Box, {
    content: () => this.content(),
  });
}
