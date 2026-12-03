import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { BarPlot, type BarPlotProps } from '@mui/x-charts/BarChart';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild, ɵsecondArgument } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `BarPlot`: Draws the bars of the chart.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-bar-plot',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiBarPlot }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiBarPlot {
  /** MUI `borderRadius` prop. */
  readonly borderRadius = input<BarPlotProps['borderRadius']>();
  /** MUI `className` prop. */
  readonly className = input<BarPlotProps['className']>();
  /** MUI `renderer` prop. */
  readonly renderer = input<BarPlotProps['renderer']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<BarPlotProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<BarPlotProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<BarPlotProps['slots']>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<BarPlotProps['onItemClick']>>[1]>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-bar-plot');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, BarPlot, {
    outputs: {
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
