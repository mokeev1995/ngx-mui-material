import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LinePlot, type LinePlotProps } from '@mui/x-charts/LineChart';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild, ɵsecondArgument } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `LinePlot`: Draws the lines of the chart.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-line-plot',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiLinePlot }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiLinePlot {
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<LinePlotProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<LinePlotProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<LinePlotProps['slots']>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<LinePlotProps['onItemClick']>>[1]>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-line-plot');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, LinePlot, {
    outputs: {
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
