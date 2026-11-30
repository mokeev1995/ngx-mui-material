import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import { ɵcollectableChild } from 'ngx-mui-material';
import { MENUBAR_RADIO_COLLECTOR, MENUBAR_RADIO_ITEM } from '../internal/menubar-collector';
import { MenubarRadioItemView, type MenubarRadioItemViewProps } from '../internal/menubar-view';

/**
 * One item of a `mui-menubar-radio-group`. Its text is the projected content.
 *
 * @see https://mui.com/material-ui/react-menubar/
 */
@Component({
  selector: 'mui-menubar-radio-item',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  providers: [{ provide: MENUBAR_RADIO_ITEM, useExisting: MuiMenubarRadioItem }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubarRadioItem {
  /** The value the group takes when the item is chosen. */
  readonly value = input<MenubarRadioItemViewProps['value']>();
  /** The text of the item for keyboard type-ahead; the content's text when not set. */
  readonly label = input<MenubarRadioItemViewProps['label']>();
  /** Whether the item is disabled. */
  readonly disabled = input<MenubarRadioItemViewProps['disabled']>();
  /** Whether choosing the item closes the menu. */
  readonly closeOnClick = input<MenubarRadioItemViewProps['closeOnClick']>();
  /** Shortcut text shown at the end of the item. */
  readonly hint = input<MenubarRadioItemViewProps['hint']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(MENUBAR_RADIO_COLLECTOR, MenubarRadioItemView, {
    content: () => this.content(),
  });
}
