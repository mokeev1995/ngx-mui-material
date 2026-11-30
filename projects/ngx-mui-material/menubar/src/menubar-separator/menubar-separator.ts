import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ɵcollectableChild } from 'ngx-mui-material';
import { MENUBAR_ENTRY, MENUBAR_ENTRY_COLLECTOR } from '../internal/menubar-collector';
import { MenubarSeparatorView } from '../internal/menubar-view';

/**
 * The line between entries of a menu.
 *
 * @see https://mui.com/material-ui/react-menubar/
 */
@Component({
  selector: 'mui-menubar-separator',
  template: '',
  host: { style: 'display: contents' },
  providers: [{ provide: MENUBAR_ENTRY, useExisting: MuiMenubarSeparator }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubarSeparator {
  readonly child = ɵcollectableChild(MENUBAR_ENTRY_COLLECTOR, MenubarSeparatorView);
}
