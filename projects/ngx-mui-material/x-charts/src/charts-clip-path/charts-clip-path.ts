import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsClipPath, type ChartsClipPathProps } from '@mui/x-charts/ChartsClipPath';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsClipPath`: A clip path for the drawing area.
 *
 * @see https://mui.com/x/react-charts/composition/
 *
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-charts-clip-path',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsClipPath }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsClipPath {
  /** MUI `offset` prop. */
  readonly offset = input<ChartsClipPathProps['offset']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-clip-path');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsClipPath, {});
}
