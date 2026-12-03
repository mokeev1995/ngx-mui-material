import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  ChartsReferenceLine,
  type ChartsReferenceLineProps,
} from '@mui/x-charts/ChartsReferenceLine';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsReferenceLine`: A line at an x or y value.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-charts-reference-line',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsReferenceLine }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsReferenceLine {
  /** MUI `axisId` prop. */
  readonly axisId = input<ChartsReferenceLineProps['axisId']>();
  /** MUI `classes` prop. */
  readonly classes = input<ChartsReferenceLineProps['classes']>();
  /** MUI `label` prop. */
  readonly label = input<ChartsReferenceLineProps['label']>();
  /** MUI `labelAlign` prop. */
  readonly labelAlign = input<ChartsReferenceLineProps['labelAlign']>();
  /** MUI `labelStyle` prop. */
  readonly labelStyle = input<ChartsReferenceLineProps['labelStyle']>();
  /** MUI `lineStyle` prop. */
  readonly lineStyle = input<ChartsReferenceLineProps['lineStyle']>();
  /** MUI `spacing` prop. */
  readonly spacing = input<ChartsReferenceLineProps['spacing']>();
  /** MUI `x` prop. */
  readonly x = input<ChartsReferenceLineProps['x']>();
  /** MUI `y` prop. */
  readonly y = input<ChartsReferenceLineProps['y']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-reference-line');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsReferenceLine, {});
}
