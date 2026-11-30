import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  input,
  output,
} from '@angular/core';
import SpeedDialAction, { type SpeedDialActionProps } from '@mui/material/SpeedDialAction';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement } from 'react';
import { SPEED_DIAL_COLLECTOR } from '../internal/speed-dial-collector';

/**
 * MUI `SpeedDialAction`. In a `mui-speed-dial` it is an action of the dial (ADR 0004): the open state
 * and the tooltip come from the dial. Give the icon as `<ng-template #icon>` or as the `icon` input.
 *
 * @see https://mui.com/material-ui/react-speed-dial-action/
 *
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-speed-dial-action',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSpeedDialAction {
  /** MUI `arrow` prop. */
  readonly arrow = input<SpeedDialActionProps['arrow']>();
  /** MUI `classes` prop. */
  readonly classes = input<SpeedDialActionProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SpeedDialActionProps['className']>();
  /** MUI `delay` prop. */
  readonly delay = input<SpeedDialActionProps['delay']>();
  /** MUI `describeChild` prop. */
  readonly describeChild = input<SpeedDialActionProps['describeChild']>();
  /** MUI `disableFocusListener` prop. */
  readonly disableFocusListener = input<SpeedDialActionProps['disableFocusListener']>();
  /** MUI `disableHoverListener` prop. */
  readonly disableHoverListener = input<SpeedDialActionProps['disableHoverListener']>();
  /** MUI `disableInteractive` prop. */
  readonly disableInteractive = input<SpeedDialActionProps['disableInteractive']>();
  /** MUI `disableTouchListener` prop. */
  readonly disableTouchListener = input<SpeedDialActionProps['disableTouchListener']>();
  /** MUI `enterDelay` prop. */
  readonly enterDelay = input<SpeedDialActionProps['enterDelay']>();
  /** MUI `enterNextDelay` prop. */
  readonly enterNextDelay = input<SpeedDialActionProps['enterNextDelay']>();
  /** MUI `enterTouchDelay` prop. */
  readonly enterTouchDelay = input<SpeedDialActionProps['enterTouchDelay']>();
  /** MUI `followCursor` prop. */
  readonly followCursor = input<SpeedDialActionProps['followCursor']>();
  /** MUI `icon` prop. */
  readonly icon = input<SpeedDialActionProps['icon']>();
  /** MUI `leaveDelay` prop. */
  readonly leaveDelay = input<SpeedDialActionProps['leaveDelay']>();
  /** MUI `leaveTouchDelay` prop. */
  readonly leaveTouchDelay = input<SpeedDialActionProps['leaveTouchDelay']>();
  /** MUI `open` prop. */
  readonly open = input<SpeedDialActionProps['open']>();
  /** MUI `placement` prop. */
  readonly placement = input<SpeedDialActionProps['placement']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<SpeedDialActionProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<SpeedDialActionProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<SpeedDialActionProps['sx']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<SpeedDialActionProps['onClose']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output<Parameters<NonNullable<SpeedDialActionProps['onOpen']>>[0]>();

  private readonly iconTemplate = contentChild<TemplateRef<unknown>>('icon', {
    descendants: false,
  });

  readonly child = ɵcollectableChild(SPEED_DIAL_COLLECTOR, SpeedDialAction, {
    outputs: {
      closed: 'onClose',
      opened: 'onOpen',
    },
    props: () => {
      const template = this.iconTemplate();
      return template ? { icon: createElement(AngularTemplate, { template }) } : {};
    },
  });
}
