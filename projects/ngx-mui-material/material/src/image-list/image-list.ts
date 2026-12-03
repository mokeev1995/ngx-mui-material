import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import ImageList, { type ImageListProps } from '@mui/material/ImageList';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { IMAGE_LIST_COLLECTOR } from '../internal/image-list-collector';
import { MuiImageListItem } from '../image-list-item/image-list-item';

/**
 * MUI `ImageList`. Its `mui-image-list-item` children are rendered by the list (ADR 0004), so the
 * markup is `ul > li` and the `variant`, `gap` and `rowHeight` reach the items as in MUI.
 *
 * @see https://mui.com/material-ui/react-image-list/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-image-list',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(IMAGE_LIST_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiImageList {
  /** MUI `classes` prop. */
  readonly classes = input<ImageListProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ImageListProps['className']>();
  /** MUI `cols` prop. */
  readonly cols = input<ImageListProps['cols']>();
  /** MUI `component` prop. */
  readonly component = input<ImageListProps['component']>();
  /** MUI `gap` prop. */
  readonly gap = input<ImageListProps['gap']>();
  /** MUI `rowHeight` prop. */
  readonly rowHeight = input<ImageListProps['rowHeight']>();
  /** MUI `sx` prop. */
  readonly sx = input<ImageListProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<ImageListProps['variant']>();

  private readonly collector = ɵinjectCollector(IMAGE_LIST_COLLECTOR);

  private readonly items = contentChildren(MuiImageListItem, { descendants: true });

  readonly react = injectReactComponent(ImageList, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
