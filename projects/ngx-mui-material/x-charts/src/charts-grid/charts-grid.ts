import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsGrid, type ChartsGridProps } from '@mui/x-charts/ChartsGrid';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsGrid`: The grid lines.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-charts-grid',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsGrid }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsGrid {
  /** MUI `classes` prop. */
  readonly classes = input<ChartsGridProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChartsGridProps['className']>();
  /** MUI `horizontal` prop. */
  readonly horizontal = input<ChartsGridProps['horizontal']>();
  /** MUI `vertical` prop. */
  readonly vertical = input<ChartsGridProps['vertical']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-grid');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsGrid, {});
}
