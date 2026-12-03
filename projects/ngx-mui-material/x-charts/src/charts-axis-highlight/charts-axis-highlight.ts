import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  ChartsAxisHighlight,
  type ChartsAxisHighlightProps,
} from '@mui/x-charts/ChartsAxisHighlight';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsAxisHighlight`: Marks the axis value under the pointer.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-charts-axis-highlight',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsAxisHighlight }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsAxisHighlight {
  /** MUI `x` prop. */
  readonly x = input<ChartsAxisHighlightProps['x']>();
  /** MUI `y` prop. */
  readonly y = input<ChartsAxisHighlightProps['y']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-axis-highlight');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsAxisHighlight, {});
}
