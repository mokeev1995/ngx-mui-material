import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { type TooltipProps } from '@mui/material/Tooltip';
import { MUI_DOM_ATTRIBUTES, MUI_MANUAL_DOM_ATTRIBUTES, MuiDomAttributes } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { TooltipWithAnchor } from '../internal/tooltip-anchor';

/**
 * MUI `Tooltip` around its content: the content sits in an inline-block `<span>` that the tooltip
 * anchors to and that receives the DOM attributes. `title` is a string input or
 * `<ng-template reactSlot="title">`.
 *
 * @see https://mui.com/material-ui/react-tooltip/
 *
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude title — string: MUI_DOM_ATTRIBUTES; rich: <ng-template reactSlot="title">
 */
@Component({
  selector: 'mui-tooltip',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTooltip {
  /** MUI `arrow` prop. */
  readonly arrow = input<TooltipProps['arrow']>();
  /** MUI `classes` prop. */
  readonly classes = input<TooltipProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TooltipProps['className']>();
  /** MUI `describeChild` prop. */
  readonly describeChild = input<TooltipProps['describeChild']>();
  /** MUI `disableFocusListener` prop. */
  readonly disableFocusListener = input<TooltipProps['disableFocusListener']>();
  /** MUI `disableHoverListener` prop. */
  readonly disableHoverListener = input<TooltipProps['disableHoverListener']>();
  /** MUI `disableInteractive` prop. */
  readonly disableInteractive = input<TooltipProps['disableInteractive']>();
  /** MUI `disableTouchListener` prop. */
  readonly disableTouchListener = input<TooltipProps['disableTouchListener']>();
  /** MUI `enterDelay` prop. */
  readonly enterDelay = input<TooltipProps['enterDelay']>();
  /** MUI `enterNextDelay` prop. */
  readonly enterNextDelay = input<TooltipProps['enterNextDelay']>();
  /** MUI `enterTouchDelay` prop. */
  readonly enterTouchDelay = input<TooltipProps['enterTouchDelay']>();
  /** MUI `followCursor` prop. */
  readonly followCursor = input<TooltipProps['followCursor']>();
  /** MUI `leaveDelay` prop. */
  readonly leaveDelay = input<TooltipProps['leaveDelay']>();
  /** MUI `leaveTouchDelay` prop. */
  readonly leaveTouchDelay = input<TooltipProps['leaveTouchDelay']>();
  /** MUI `open` prop. */
  readonly open = input<TooltipProps['open']>();
  /** MUI `placement` prop. */
  readonly placement = input<TooltipProps['placement']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TooltipProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TooltipProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TooltipProps['sx']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<TooltipProps['onClose']>>[0]>();
  /** MUI `onOpen`. */
  readonly opened = output<Parameters<NonNullable<TooltipProps['onOpen']>>[0]>();

  private readonly dom = inject(MuiDomAttributes, { self: true });

  readonly react = injectReactComponent(TooltipWithAnchor, {
    props: () => {
      const { title, ...anchor } = this.dom.attributes();
      return { ...(title === undefined ? {} : { title }), anchor };
    },
    outputs: {
      closed: 'onClose',
      opened: 'onOpen',
    },
  });
}
