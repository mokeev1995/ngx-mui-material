import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { PiePlot, type PiePlotProps } from '@mui/x-charts/PieChart';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild, ɵsecondArgument } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `PiePlot`: Draws pie arcs.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-pie-plot',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiPiePlot }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPiePlot {
  /** MUI `className` prop. */
  readonly className = input<PiePlotProps['className']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<PiePlotProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<PiePlotProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<PiePlotProps['slots']>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<PiePlotProps['onItemClick']>>[1]>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-pie-plot');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, PiePlot, {
    outputs: {
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
