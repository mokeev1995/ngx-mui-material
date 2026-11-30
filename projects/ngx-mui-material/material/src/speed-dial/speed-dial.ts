import { ChangeDetectionStrategy, Component, contentChildren, input, output } from '@angular/core';
import SpeedDial, { type SpeedDialProps } from '@mui/material/SpeedDial';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { createElement } from 'react';
import { SPEED_DIAL_COLLECTOR, SPEED_DIAL_ICON_COLLECTOR } from '../internal/speed-dial-collector';
import { MuiSpeedDialAction } from '../speed-dial-action/speed-dial-action';

/**
 * MUI `SpeedDial`. Its actions are `mui-speed-dial-action`s; a `mui-speed-dial-icon` in it is the
 * icon of the trigger (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-speed-dial/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-speed-dial',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    ɵprovideCollector(SPEED_DIAL_COLLECTOR),
    ɵprovideCollector(SPEED_DIAL_ICON_COLLECTOR),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSpeedDial {
  /** MUI `ariaLabel` prop. */
  readonly ariaLabel = input<SpeedDialProps['ariaLabel']>();
  /** MUI `classes` prop. */
  readonly classes = input<SpeedDialProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SpeedDialProps['className']>();
  /** MUI `direction` prop. */
  readonly direction = input<SpeedDialProps['direction']>();
  /** MUI `FabProps` prop. */
  readonly FabProps = input<SpeedDialProps['FabProps']>();
  /** MUI `hidden` prop. */
  readonly hidden = input<SpeedDialProps['hidden']>();
  /** MUI `icon` prop. */
  readonly icon = input<SpeedDialProps['icon']>();
  /** MUI `open` prop. */
  readonly open = input<SpeedDialProps['open']>();
  /** MUI `openIcon` prop. */
  readonly openIcon = input<SpeedDialProps['openIcon']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<SpeedDialProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<SpeedDialProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<SpeedDialProps['sx']>();
  /** MUI `transitionDuration` prop. */
  readonly transitionDuration = input<SpeedDialProps['transitionDuration']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<SpeedDialProps['onClose']>>[1]>();
  /** MUI `onOpen`. */
  readonly opened = output<Parameters<NonNullable<SpeedDialProps['onOpen']>>[1]>();

  private readonly collector = ɵinjectCollector(SPEED_DIAL_COLLECTOR);
  private readonly icons = ɵinjectCollector(SPEED_DIAL_ICON_COLLECTOR);

  private readonly actions = contentChildren(MuiSpeedDialAction, { descendants: true });

  readonly react = injectReactComponent(SpeedDial, {
    outputs: {
      closed: { prop: 'onClose', map: ɵsecondArgument },
      opened: { prop: 'onOpen', map: ɵsecondArgument },
    },
    props: () => {
      // A `mui-speed-dial-icon` in the dial is its `icon`: MUI hands it the open state.
      const icon = this.icons.children()[0];
      return {
        children: ɵrenderCollected(
          this.collector,
          this.actions().map((action) => action.child),
        ),
        ...(icon ? { icon: createElement(icon.component, icon.props()) } : {}),
      };
    },
  });
}
