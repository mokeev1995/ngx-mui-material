import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import { TreeItem, type TreeItemProps } from '@mui/x-tree-view/TreeItem';
import {
  MUI_DOM_ATTRIBUTES,
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { TREE_ITEM_CHILD, TREE_ITEMS_COLLECTOR, ɵrequireTreeView } from '../internal/tree-items';

/**
 * MUI `TreeItem`.
 *
 * @see https://mui.com/x/react-tree-view/simple-tree-view/items/
 *
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude onBlur — native DOM event: bind (blur) on the host
 * @muiExclude onKeyDown — native DOM event: bind (keydown) on the host
 */
@Component({
  selector: 'mui-tree-item',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    ɵprovideCollector(TREE_ITEMS_COLLECTOR),
    { provide: TREE_ITEM_CHILD, useExisting: MuiTreeItem },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTreeItem {
  /** MUI `classes` prop. */
  readonly classes = input<TreeItemProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TreeItemProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<TreeItemProps['disabled']>();
  /** MUI `disableSelection` prop. */
  readonly disableSelection = input<TreeItemProps['disableSelection']>();
  /** MUI `itemId` prop. */
  readonly itemId = input.required<TreeItemProps['itemId']>();
  /** MUI `label` prop. */
  readonly label = input<TreeItemProps['label']>();
  /** MUI `onFocus` prop. */
  readonly onFocus = input<TreeItemProps['onFocus']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TreeItemProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TreeItemProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TreeItemProps['sx']>();

  private readonly collector = ɵinjectCollector(TREE_ITEMS_COLLECTOR);

  private readonly items = contentChildren(TREE_ITEM_CHILD, { descendants: true });

  private readonly insideTree = ɵrequireTreeView('mui-tree-item');

  readonly child = ɵcollectableChild(TREE_ITEMS_COLLECTOR, TreeItem, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
