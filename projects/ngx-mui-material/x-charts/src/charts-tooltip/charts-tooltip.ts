import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsTooltip, type ChartsTooltipProps } from '@mui/x-charts/ChartsTooltip';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsTooltip`: The tooltip.
 *
 * @see https://mui.com/x/react-charts/composition/
 *
 * @muiExclude popperRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-charts-tooltip',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsTooltip }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsTooltip {
  /** MUI `anchor` prop. */
  readonly anchor = input<ChartsTooltipProps['anchor']>();
  /** MUI `anchorEl` prop. */
  readonly anchorEl = input<ChartsTooltipProps['anchorEl']>();
  /** MUI `classes` prop. */
  readonly classes = input<ChartsTooltipProps['classes']>();
  /** MUI `component` prop. */
  readonly component = input<ChartsTooltipProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<ChartsTooltipProps['container']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<ChartsTooltipProps['disablePortal']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<ChartsTooltipProps['keepMounted']>();
  /** MUI `modifiers` prop. */
  readonly modifiers = input<ChartsTooltipProps['modifiers']>();
  /** MUI `open` prop. */
  readonly open = input<ChartsTooltipProps['open']>();
  /** MUI `placement` prop. */
  readonly placement = input<ChartsTooltipProps['placement']>();
  /** MUI `popperOptions` prop. */
  readonly popperOptions = input<ChartsTooltipProps['popperOptions']>();
  /** MUI `position` prop. */
  readonly position = input<ChartsTooltipProps['position']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChartsTooltipProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChartsTooltipProps['slots']>();
  /** MUI `sort` prop. */
  readonly sort = input<ChartsTooltipProps['sort']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsTooltipProps['sx']>();
  /** MUI `transition` prop. */
  readonly transition = input<ChartsTooltipProps['transition']>();
  /** MUI `trigger` prop. */
  readonly trigger = input<ChartsTooltipProps['trigger']>();

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsTooltip, {});
}
