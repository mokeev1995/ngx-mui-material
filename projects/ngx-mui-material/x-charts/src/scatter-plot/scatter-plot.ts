import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ScatterPlot, type ScatterPlotProps } from '@mui/x-charts/ScatterChart';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild, ɵsecondArgument } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ScatterPlot`: Draws scatter points.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-scatter-plot',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiScatterPlot }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiScatterPlot {
  /** MUI `classes` prop. */
  readonly classes = input<ScatterPlotProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ScatterPlotProps['className']>();
  /** MUI `renderer` prop. */
  readonly renderer = input<ScatterPlotProps['renderer']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ScatterPlotProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ScatterPlotProps['slots']>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<ScatterPlotProps['onItemClick']>>[1]>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-scatter-plot');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ScatterPlot, {
    outputs: {
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
