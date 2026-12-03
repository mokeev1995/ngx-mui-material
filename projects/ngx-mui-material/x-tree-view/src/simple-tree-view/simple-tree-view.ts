import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  input,
  output,
  type InputSignal,
} from '@angular/core';
import { SimpleTreeView, type SimpleTreeViewProps } from '@mui/x-tree-view/SimpleTreeView';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { TREE_ITEM_CHILD, TREE_ITEMS_COLLECTOR } from '../internal/tree-items';

/** The props of the MUI component with the type arguments the wrapper accepts. */
type Props = SimpleTreeViewProps<boolean | undefined>;

/**
 * MUI `SimpleTreeView`.
 *
 * @see https://mui.com/x/react-tree-view/simple-tree-view/items/
 *
 * @muiExclude defaultExpandedItems — uncontrolled default: leave `expandedItems` unset and the tree keeps its own state
 * @muiExclude defaultSelectedItems — uncontrolled default: leave `selectedItems` unset
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-simple-tree-view',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(TREE_ITEMS_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSimpleTreeView {
  /** MUI `apiRef` prop: the object from `injectTreeViewApiRef()`. */
  readonly apiRef = input<Props['apiRef']>();
  /** MUI `checkboxSelection` prop. */
  readonly checkboxSelection = input<Props['checkboxSelection']>();
  /** MUI `classes` prop. */
  readonly classes = input<Props['classes']>();
  /** MUI `className` prop. */
  readonly className = input<Props['className']>();
  /** MUI `disabledItemsFocusable` prop. */
  readonly disabledItemsFocusable = input<Props['disabledItemsFocusable']>();
  /** MUI `disableSelection` prop. */
  readonly disableSelection = input<Props['disableSelection']>();
  /** MUI `expansionTrigger` prop. */
  readonly expansionTrigger = input<Props['expansionTrigger']>();
  /** MUI `itemChildrenIndentation` prop. */
  readonly itemChildrenIndentation = input<Props['itemChildrenIndentation']>();
  /** MUI `itemHeight` prop. */
  readonly itemHeight = input<Props['itemHeight']>();
  /** MUI `multiSelect` prop. */
  readonly multiSelect = input<Props['multiSelect']>();
  /** MUI `selectionPropagation` prop. */
  readonly selectionPropagation = input<Props['selectionPropagation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<Props['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<Props['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<Props['sx']>();
  /**
   * MUI `expandedItems`: set it to control the state, or bind `[(expandedItems)]`. Left unset, the tree keeps its
   * own state (MUI X treats any defined value as controlled).
   */
  readonly expandedItems: InputSignal<Props['expandedItems']> = input<Props['expandedItems']>();
  /** MUI `onExpandedItemsChange`. */
  readonly expandedItemsChange =
    output<Parameters<NonNullable<Props['onExpandedItemsChange']>>[1]>();
  /**
   * MUI `selectedItems`: set it to control the state, or bind `[(selectedItems)]`. Left unset, the tree keeps its
   * own state (MUI X treats any defined value as controlled).
   */
  readonly selectedItems: InputSignal<Props['selectedItems']> = input<Props['selectedItems']>();
  /** MUI `onSelectedItemsChange`. */
  readonly selectedItemsChange =
    output<Parameters<NonNullable<Props['onSelectedItemsChange']>>[1]>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<Props['onItemClick']>>[1]>();
  /** MUI `onItemExpansionToggle`. */
  readonly itemExpansionToggle =
    output<Parameters<NonNullable<Props['onItemExpansionToggle']>>[1]>();
  /** MUI `onItemFocus`. */
  readonly itemFocus = output<Parameters<NonNullable<Props['onItemFocus']>>[1]>();
  /** MUI `onItemSelectionToggle`. */
  readonly itemSelectionToggle =
    output<Parameters<NonNullable<Props['onItemSelectionToggle']>>[1]>();

  private readonly collector = ɵinjectCollector(TREE_ITEMS_COLLECTOR);

  private readonly items = contentChildren(TREE_ITEM_CHILD, { descendants: true });

  readonly react = injectReactComponent(SimpleTreeView, {
    outputs: {
      expandedItemsChange: { prop: 'onExpandedItemsChange', map: ɵsecondArgument },
      selectedItemsChange: { prop: 'onSelectedItemsChange', map: ɵsecondArgument },
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
      itemExpansionToggle: { prop: 'onItemExpansionToggle', map: ɵsecondArgument },
      itemFocus: { prop: 'onItemFocus', map: ɵsecondArgument },
      itemSelectionToggle: { prop: 'onItemSelectionToggle', map: ɵsecondArgument },
    },
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
