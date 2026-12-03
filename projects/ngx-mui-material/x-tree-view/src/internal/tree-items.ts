import { InjectionToken, inject } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

/**
 * Tree items register with this collector. `mui-simple-tree-view` and every `mui-tree-item` provide
 * it, so an item belongs to the nearest parent and renders inside its group (`ul > li > ul > li`,
 * ADR 0004, D31).
 */
export const TREE_ITEMS_COLLECTOR = ɵcreateCollector('tree-items');

/** What a tree item provides, so its parent renders the items in template order. */
export const TREE_ITEM_CHILD = new InjectionToken<{ readonly child: ɵCollectedChild }>(
  'MUI tree item',
);

/**
 * Checks that the current item sits in `mui-simple-tree-view` (or in another item). A tree item
 * needs the tree's context, so outside it this throws a clear error instead of React's. Call it in a
 * field initializer before the item's `ɵcollectableChild`.
 *
 * @internal
 */
export function ɵrequireTreeView(selector: string): true {
  if (!inject(TREE_ITEMS_COLLECTOR, { optional: true, skipSelf: true })) {
    throw new Error(`<${selector}> must be placed inside <mui-simple-tree-view>.`);
  }
  return true;
}
