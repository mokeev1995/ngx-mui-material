import { ChangeDetectionStrategy, Component, contentChildren, input, output } from '@angular/core';
import Menu, { type MenuProps } from '@mui/material/Menu';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { LIST_CHILD, LIST_COLLECTOR } from '../internal/list-collector';
import { SELECT_COLLECTOR } from '../internal/select-collector';

/**
 * MUI `Menu`: a popover list. `[open]` and `[anchorEl]` place it; `(closed)` reports the reason. It
 * collects the `mui-menu-item`, `mui-divider` and `mui-list-subheader` placed in it (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-menu/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-menu',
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
export class MuiMenu {
  /** MUI `anchorEl` prop. */
  readonly anchorEl = input<MenuProps['anchorEl']>();
  /** MUI `anchorOrigin` prop. */
  readonly anchorOrigin = input<MenuProps['anchorOrigin']>();
  /** MUI `anchorPosition` prop. */
  readonly anchorPosition = input<MenuProps['anchorPosition']>();
  /** MUI `anchorReference` prop. */
  readonly anchorReference = input<MenuProps['anchorReference']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<MenuProps['autoFocus']>();
  /** MUI `classes` prop. */
  readonly classes = input<MenuProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<MenuProps['className']>();
  /** MUI `closeAfterTransition` prop. */
  readonly closeAfterTransition = input<MenuProps['closeAfterTransition']>();
  /** MUI `component` prop. */
  readonly component = input<MenuProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<MenuProps['container']>();
  /** MUI `disableAutoFocus` prop. */
  readonly disableAutoFocus = input<MenuProps['disableAutoFocus']>();
  /** MUI `disableAutoFocusItem` prop. */
  readonly disableAutoFocusItem = input<MenuProps['disableAutoFocusItem']>();
  /** MUI `disableEnforceFocus` prop. */
  readonly disableEnforceFocus = input<MenuProps['disableEnforceFocus']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<MenuProps['disablePortal']>();
  /** MUI `disableRestoreFocus` prop. */
  readonly disableRestoreFocus = input<MenuProps['disableRestoreFocus']>();
  /** MUI `disableScrollLock` prop. */
  readonly disableScrollLock = input<MenuProps['disableScrollLock']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<MenuProps['elevation']>();
  /** MUI `hideBackdrop` prop. */
  readonly hideBackdrop = input<MenuProps['hideBackdrop']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<MenuProps['keepMounted']>();
  /** MUI `marginThreshold` prop. */
  readonly marginThreshold = input<MenuProps['marginThreshold']>();
  /** MUI `open` prop. */
  readonly open = input<MenuProps['open']>();
  /** MUI `PopoverClasses` prop. */
  readonly PopoverClasses = input<MenuProps['PopoverClasses']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<MenuProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<MenuProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<MenuProps['sx']>();
  /** MUI `transformOrigin` prop. */
  readonly transformOrigin = input<MenuProps['transformOrigin']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<MenuProps['transitionDuration']>();
  /** MUI `variant` prop. */
  readonly variant = input<MenuProps['variant']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<MenuProps['onClose']>>[1]>();
  /** MUI `onTransitionEnter`. */
  readonly transitionEnter = output();
  /** MUI `onTransitionExited`. */
  readonly transitionExited = output();

  private readonly collector = ɵinjectCollector(LIST_COLLECTOR);

  private readonly items = contentChildren(LIST_CHILD, { descendants: true });

  readonly react = injectReactComponent(Menu, {
    outputs: {
      closed: { prop: 'onClose', map: ɵsecondArgument },
    },
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
