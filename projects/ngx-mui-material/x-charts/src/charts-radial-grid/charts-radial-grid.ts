import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsRadialGrid, type ChartsRadialGridProps } from '@mui/x-charts/ChartsRadialGrid';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsRadialGrid`: The grid of spokes and circles.
 *
 * @see https://mui.com/x/react-charts/radial-axes/
 */
@Component({
  selector: 'mui-charts-radial-grid',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsRadialGrid }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsRadialGrid {
  /** MUI `classes` prop. */
  readonly classes = input<ChartsRadialGridProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChartsRadialGridProps['className']>();
  /** MUI `radius` prop. */
  readonly radius = input<ChartsRadialGridProps['radius']>();
  /** MUI `rotation` prop. */
  readonly rotation = input<ChartsRadialGridProps['rotation']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-radial-grid');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsRadialGrid, {});
}
