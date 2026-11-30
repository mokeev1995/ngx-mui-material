import { ChangeDetectionStrategy, Component, contentChildren, input, model } from '@angular/core';
import {
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import {
  MENUBAR_ENTRY,
  MENUBAR_ENTRY_COLLECTOR,
  MENUBAR_RADIO_COLLECTOR,
  MENUBAR_RADIO_ITEM,
} from '../internal/menubar-collector';
import { MenubarRadioGroupView, type MenubarRadioGroupViewProps } from '../internal/menubar-view';

/**
 * A group of mutually exclusive menu items: `[(value)]` is the `value` of the chosen
 * `mui-menubar-radio-item`. It renders only its radio items (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-menubar/
 */
@Component({
  selector: 'mui-menubar-radio-group',
  template: '',
  host: { style: 'display: contents' },
  providers: [
    ɵprovideCollector(MENUBAR_RADIO_COLLECTOR),
    { provide: MENUBAR_ENTRY, useExisting: MuiMenubarRadioGroup },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubarRadioGroup {
  /** The chosen value. */
  readonly value = model<MenubarRadioGroupViewProps['value']>('');
  /** Whether the whole group is disabled. */
  readonly disabled = input<MenubarRadioGroupViewProps['disabled']>();

  private readonly collector = ɵinjectCollector(MENUBAR_RADIO_COLLECTOR);

  private readonly items = contentChildren(MENUBAR_RADIO_ITEM, { descendants: true });

  readonly child = ɵcollectableChild(MENUBAR_ENTRY_COLLECTOR, MenubarRadioGroupView, {
    outputs: { valueChange: 'onValueChange' },
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
