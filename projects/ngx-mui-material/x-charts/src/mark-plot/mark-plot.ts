import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MarkPlot, type MarkPlotProps } from '@mui/x-charts/LineChart';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild, ɵsecondArgument } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `MarkPlot`: Draws the marks of line series.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-mark-plot',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiMarkPlot }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMarkPlot {
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<MarkPlotProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<MarkPlotProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<MarkPlotProps['slots']>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<MarkPlotProps['onItemClick']>>[1]>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-mark-plot');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, MarkPlot, {
    outputs: {
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
