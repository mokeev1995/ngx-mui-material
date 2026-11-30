import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import MenuList, { type MenuListProps } from '@mui/material/MenuList';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { LIST_CHILD, LIST_COLLECTOR } from '../internal/list-collector';
import { SELECT_COLLECTOR } from '../internal/select-collector';

/**
 * MUI `MenuList`: the bare list of a menu, with arrow-key navigation. It collects its
 * `mui-menu-item`, `mui-divider` and `mui-list-subheader` (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-menu-list/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-menu-list',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    ɵprovideCollector(LIST_COLLECTOR),
    // Menu items collect with the select's token: one collector for items, dividers and subheaders.
    { provide: SELECT_COLLECTOR, useExisting: LIST_COLLECTOR },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenuList {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<MenuListProps['autoFocus']>();
  /** MUI `autoFocusItem` prop. */
  readonly autoFocusItem = input<MenuListProps['autoFocusItem']>();
  /** MUI `classes` prop. */
  readonly classes = input<MenuListProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<MenuListProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<MenuListProps['component']>();
  /** MUI `dense` prop. */
  readonly dense = input<MenuListProps['dense']>();
  /** MUI `disabledItemsFocusable` prop. */
  readonly disabledItemsFocusable = input<MenuListProps['disabledItemsFocusable']>();
  /** MUI `disableListWrap` prop. */
  readonly disableListWrap = input<MenuListProps['disableListWrap']>();
  /** MUI `disablePadding` prop. */
  readonly disablePadding = input<MenuListProps['disablePadding']>();
  /** MUI `subheader` prop. */
  readonly subheader = input<MenuListProps['subheader']>();
  /** MUI `sx` prop. */
  readonly sx = input<MenuListProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<MenuListProps['variant']>();

  private readonly collector = ɵinjectCollector(LIST_COLLECTOR);

  private readonly items = contentChildren(LIST_CHILD, { descendants: true });

  readonly react = injectReactComponent(MenuList, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
