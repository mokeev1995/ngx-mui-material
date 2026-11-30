import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { MENUBAR_COLLECTOR } from '../internal/menubar-collector';
import { MenubarView, type MenubarViewProps } from '../internal/menubar-view';
import { MuiMenubarMenu } from '../menubar-menu/menubar-menu';

/**
 * A menu bar, like the one of a desktop application: a row of `mui-menubar-menu` triggers, each
 * opening a menu. Material UI has no such component; its page styles Base UI's `Menubar` with the
 * Material UI theme, and so does this one (ADR 0012). It collects its `mui-menubar-menu` children
 * (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-menubar/
 */
@Component({
  selector: 'mui-menubar',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(MENUBAR_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenubar {
  /** The orientation of the bar. */
  readonly orientation = input<MenubarViewProps['orientation']>();
  /** Whether the whole bar is disabled. */
  readonly disabled = input<MenubarViewProps['disabled']>();
  /** Whether keyboard focus wraps around at the ends of the bar. */
  readonly loopFocus = input<MenubarViewProps['loopFocus']>();
  /** Whether an open menu is modal. */
  readonly modal = input<MenubarViewProps['modal']>();
  /** Class names for the root element. */
  readonly className = input<MenubarViewProps['className']>();
  /** The system prop of the root element. */
  readonly sx = input<MenubarViewProps['sx']>();

  private readonly collector = ɵinjectCollector(MENUBAR_COLLECTOR);

  private readonly menus = contentChildren(MuiMenubarMenu, { descendants: true });

  readonly react = injectReactComponent(MenubarView, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.menus().map((menu) => menu.child),
      ),
    }),
  });
}
