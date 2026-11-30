import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import {
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { MENUBAR_ENTRY, MENUBAR_ENTRY_COLLECTOR } from '../internal/menubar-collector';
import { MenubarGroupView, type MenubarGroupViewProps } from '../internal/menubar-view';

/**
 * Entries of a menu under a heading: the `label`.
 *
 * @see https://mui.com/material-ui/react-menubar/
 */
@Component({
  selector: 'mui-menubar-group',
  template: '',
  host: { style: 'display: contents' },
  providers: [
    ɵprovideCollector(MENUBAR_ENTRY_COLLECTOR),
    { provide: MENUBAR_ENTRY, useExisting: MuiMenubarGroup },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubarGroup {
  /** The heading of the group. */
  readonly label = input<MenubarGroupViewProps['label']>();

  private readonly collector = ɵinjectCollector(MENUBAR_ENTRY_COLLECTOR);

  private readonly entries = contentChildren(MENUBAR_ENTRY, { descendants: true });

  readonly child = ɵcollectableChild(MENUBAR_ENTRY_COLLECTOR, MenubarGroupView, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.entries().map((entry) => entry.child),
      ),
    }),
  });
}
