import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  input,
  model,
  viewChild,
} from '@angular/core';
import { ɵcollectableChild } from 'ngx-mui-material';
import { MENUBAR_ENTRY, MENUBAR_ENTRY_COLLECTOR } from '../internal/menubar-collector';
import {
  MenubarCheckboxItemView,
  type MenubarCheckboxItemViewProps,
} from '../internal/menubar-view';

/**
 * A menu item that is switched on and off: `[(checked)]`. Its text is the projected content.
 *
 * @see https://mui.com/material-ui/react-menubar/
 */
@Component({
  selector: 'mui-menubar-checkbox-item',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  providers: [{ provide: MENUBAR_ENTRY, useExisting: MuiMenubarCheckboxItem }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubarCheckboxItem {
  /** Whether the item is checked. */
  readonly checked = model<MenubarCheckboxItemViewProps['checked']>(false);
  /** The text of the item for keyboard type-ahead; the content's text when not set. */
  readonly label = input<MenubarCheckboxItemViewProps['label']>();
  /** Whether the item is disabled. */
  readonly disabled = input<MenubarCheckboxItemViewProps['disabled']>();
  /** Whether choosing the item closes the menu. */
  readonly closeOnClick = input<MenubarCheckboxItemViewProps['closeOnClick']>();
  /** Shortcut text shown at the end of the item. */
  readonly hint = input<MenubarCheckboxItemViewProps['hint']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(MENUBAR_ENTRY_COLLECTOR, MenubarCheckboxItemView, {
    content: () => this.content(),
    outputs: { checkedChange: 'onCheckedChange' },
  });
}
