import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { AreaPlot, type AreaPlotProps } from '@mui/x-charts/LineChart';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild, ɵsecondArgument } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `AreaPlot`: Draws the filled areas under lines.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-area-plot',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiAreaPlot }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAreaPlot {
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<AreaPlotProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<AreaPlotProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<AreaPlotProps['slots']>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<AreaPlotProps['onItemClick']>>[1]>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-area-plot');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, AreaPlot, {
    outputs: {
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
