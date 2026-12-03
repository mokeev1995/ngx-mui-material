import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import ImageListItem, { type ImageListItemProps } from '@mui/material/ImageListItem';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { IMAGE_LIST_COLLECTOR } from '../internal/image-list-collector';

/**
 * MUI `ImageListItem`. Put an `<img muiImageListItemImg>` (and a `mui-image-list-item-bar`) inside.
 *
 * @see https://mui.com/material-ui/react-image-list-item/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-image-list-item',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiImageListItem {
  /** MUI `classes` prop. */
  readonly classes = input<ImageListItemProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ImageListItemProps['className']>();
  /** MUI `cols` prop. */
  readonly cols = input<ImageListItemProps['cols']>();
  /** MUI `component` prop. */
  readonly component = input<ImageListItemProps['component']>();
  /** MUI `rows` prop. */
  readonly rows = input<ImageListItemProps['rows']>();
  /** MUI `sx` prop. */
  readonly sx = input<ImageListItemProps['sx']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(IMAGE_LIST_COLLECTOR, ImageListItem, {
    content: () => this.content(),
  });
}
