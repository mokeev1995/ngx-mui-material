import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import {
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import {
  MENUBAR_COLLECTOR,
  MENUBAR_ENTRY,
  MENUBAR_ENTRY_COLLECTOR,
} from '../internal/menubar-collector';
import { MenubarMenuView, type MenubarMenuViewProps } from '../internal/menubar-view';

/**
 * One menu of a `mui-menubar`: a trigger and the popup it opens. Put `mui-menubar-item`,
 * `mui-menubar-checkbox-item`, `mui-menubar-radio-group`, `mui-menubar-separator`,
 * `mui-menubar-group` and `mui-menubar-submenu` inside; anything else is not rendered (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-menubar/
 */
@Component({
  selector: 'mui-menubar-menu',
  template: '',
  host: { style: 'display: contents' },
  providers: [ɵprovideCollector(MENUBAR_ENTRY_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubarMenu {
  /** The text of the button that opens the menu. */
  readonly label = input<MenubarMenuViewProps['label']>();
  /** Whether the menu cannot be opened. */
  readonly disabled = input<MenubarMenuViewProps['disabled']>();
  /** The offset of the popup from its trigger, in pixels. */
  readonly sideOffset = input<MenubarMenuViewProps['sideOffset']>();
  /** The offset along the trigger, in pixels. */
  readonly alignOffset = input<MenubarMenuViewProps['alignOffset']>();

  private readonly collector = ɵinjectCollector(MENUBAR_ENTRY_COLLECTOR);

  private readonly entries = contentChildren(MENUBAR_ENTRY, { descendants: true });

  readonly child = ɵcollectableChild(MENUBAR_COLLECTOR, MenubarMenuView, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.entries().map((entry) => entry.child),
      ),
    }),
  });
}
