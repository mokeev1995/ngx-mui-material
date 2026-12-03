import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import Masonry, { type MasonryProps } from '@mui/lab/Masonry';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { MASONRY_COLLECTOR } from '../internal/masonry-collector';
import { MuiMasonryItem } from '../masonry-item/masonry-item';

/**
 * MUI `Masonry`. Put the items in `mui-masonry-item`: the layout reads the items as direct children
 * of the root, so the list renders them itself (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-masonry/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-masonry',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(MASONRY_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMasonry {
  /** MUI `classes` prop. */
  readonly classes = input<MasonryProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<MasonryProps['className']>();
  /** MUI `columns` prop. */
  readonly columns = input<MasonryProps['columns']>();
  /** MUI `defaultColumns` prop. */
  readonly defaultColumns = input<MasonryProps['defaultColumns']>();
  /** MUI `defaultHeight` prop. */
  readonly defaultHeight = input<MasonryProps['defaultHeight']>();
  /** MUI `defaultSpacing` prop. */
  readonly defaultSpacing = input<MasonryProps['defaultSpacing']>();
  /** MUI `sequential` prop. */
  readonly sequential = input<MasonryProps['sequential']>();
  /** MUI `spacing` prop. */
  readonly spacing = input<MasonryProps['spacing']>();
  /** MUI `sx` prop. */
  readonly sx = input<MasonryProps['sx']>();

  private readonly collector = ɵinjectCollector(MASONRY_COLLECTOR);

  private readonly items = contentChildren(MuiMasonryItem, { descendants: true });

  readonly react = injectReactComponent(Masonry, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
