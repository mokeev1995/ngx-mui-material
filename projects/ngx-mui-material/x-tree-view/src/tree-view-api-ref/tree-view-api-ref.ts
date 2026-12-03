import { signal, type Signal } from '@angular/core';
import type { RichTreeViewApiRef } from '@mui/x-tree-view/RichTreeView';

/** The API object of a tree view (`apiRef.current`): items, expansion, selection and focus. */
export type MuiTreeViewApi = NonNullable<RichTreeViewApiRef['current']>;

/** What {@link injectTreeViewApiRef} returns. */
export interface MuiTreeViewApiRef {
  /** Pass it as `[apiRef]` of `mui-rich-tree-view` or `mui-simple-tree-view`; the tree fills `current`. */
  readonly apiRef: { current: MuiTreeViewApi | undefined };
  /** `true` once the tree has filled `apiRef.current`. */
  readonly ready: Signal<boolean>;
}

/**
 * The reference to the tree's API object (MUI `useRichTreeViewApiRef` and `useSimpleTreeViewApiRef`).
 * Call it in a field initializer and pass `apiRef` to the tree view; use `ready` to know when
 * `apiRef.current` can be read.
 *
 * @example
 * ```ts
 * protected readonly tree = injectTreeViewApiRef();
 * // <mui-rich-tree-view [items]="items" [apiRef]="tree.apiRef" />
 * // tree.apiRef.current?.setItemExpansion?.({ itemId: 'docs', shouldBeExpanded: true });
 * ```
 */
export function injectTreeViewApiRef(): MuiTreeViewApiRef {
  const ready = signal(false);
  let current: MuiTreeViewApi | undefined;
  const apiRef = {
    get current() {
      return current;
    },
    set current(api: MuiTreeViewApi | undefined) {
      current = api;
      ready.set(api !== undefined);
    },
  };
  return { apiRef, ready: ready.asReadonly() };
}
