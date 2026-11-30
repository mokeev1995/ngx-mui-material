import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  input,
  viewChild,
} from '@angular/core';
import { ɵcollectableChild } from 'ngx-mui-material';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement } from 'react';
import { MENUBAR_ENTRY, MENUBAR_ENTRY_COLLECTOR } from '../internal/menubar-collector';
import { MenubarItemView, type MenubarItemViewProps } from '../internal/menubar-view';

/**
 * An item of a menu. Its text is the projected content. Listen to `(click)` on it; give the icon
 * as `<ng-template #icon>` (a collected child has no `reactSlot`).
 *
 * @see https://mui.com/material-ui/react-menubar/
 *
 * @muiExclude onClick — the native `(click)` of the host
 */
@Component({
  selector: 'mui-menubar-item',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  providers: [{ provide: MENUBAR_ENTRY, useExisting: MuiMenubarItem }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubarItem {
  /** The text of the item for keyboard type-ahead; the content's text when not set. */
  readonly label = input<MenubarItemViewProps['label']>();
  /** Whether the item is disabled. */
  readonly disabled = input<MenubarItemViewProps['disabled']>();
  /** Whether choosing the item closes the menu. */
  readonly closeOnClick = input<MenubarItemViewProps['closeOnClick']>();
  /** Shortcut text shown at the end of the item. */
  readonly hint = input<MenubarItemViewProps['hint']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  private readonly iconTemplate = contentChild<TemplateRef<unknown>>('icon', {
    descendants: false,
  });

  readonly child = ɵcollectableChild(MENUBAR_ENTRY_COLLECTOR, MenubarItemView, {
    content: () => this.content(),
    props: () => {
      const template = this.iconTemplate();
      return template ? { icon: createElement(AngularTemplate, { template }) } : {};
    },
  });
}
