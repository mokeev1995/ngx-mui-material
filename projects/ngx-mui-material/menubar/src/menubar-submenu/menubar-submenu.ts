import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  contentChildren,
  input,
} from '@angular/core';
import {
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement } from 'react';
import { MENUBAR_ENTRY, MENUBAR_ENTRY_COLLECTOR } from '../internal/menubar-collector';
import { MenubarSubmenuView, type MenubarSubmenuViewProps } from '../internal/menubar-view';

/**
 * An entry that opens a nested menu: the `label` is its text, the entries placed inside make the
 * nested menu. Give the icon as `<ng-template #icon>`.
 *
 * @see https://mui.com/material-ui/react-menubar/
 */
@Component({
  selector: 'mui-menubar-submenu',
  template: '',
  host: { style: 'display: contents' },
  providers: [
    ɵprovideCollector(MENUBAR_ENTRY_COLLECTOR),
    { provide: MENUBAR_ENTRY, useExisting: MuiMenubarSubmenu },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubarSubmenu {
  /** The text of the entry that opens the submenu. */
  readonly label = input<MenubarSubmenuViewProps['label']>();
  /** Whether the submenu cannot be opened. */
  readonly disabled = input<MenubarSubmenuViewProps['disabled']>();

  private readonly collector = ɵinjectCollector(MENUBAR_ENTRY_COLLECTOR);

  private readonly entries = contentChildren(MENUBAR_ENTRY, { descendants: true });

  private readonly iconTemplate = contentChild<TemplateRef<unknown>>('icon', {
    descendants: false,
  });

  readonly child = ɵcollectableChild(MENUBAR_ENTRY_COLLECTOR, MenubarSubmenuView, {
    props: () => {
      const template = this.iconTemplate();
      return {
        ...(template ? { icon: createElement(AngularTemplate, { template }) } : {}),
        children: ɵrenderCollected(
          this.collector,
          this.entries().map((entry) => entry.child),
        ),
      };
    },
  });
}
