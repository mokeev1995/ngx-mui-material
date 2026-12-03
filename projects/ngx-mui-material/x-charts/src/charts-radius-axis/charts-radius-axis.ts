import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsRadiusAxis, type ChartsRadiusAxisProps } from '@mui/x-charts/ChartsRadiusAxis';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsRadiusAxis`: The axis along the radius.
 *
 * @see https://mui.com/x/react-charts/radial-axes/
 */
@Component({
  selector: 'mui-charts-radius-axis',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsRadiusAxis }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsRadiusAxis {
  /** MUI `axis` prop. */
  readonly axis = input<ChartsRadiusAxisProps['axis']>();
  /** MUI `axisId` prop. */
  readonly axisId = input<ChartsRadiusAxisProps['axisId']>();
  /** MUI `classes` prop. */
  readonly classes = input<ChartsRadiusAxisProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChartsRadiusAxisProps['className']>();
  /** MUI `disableLine` prop. */
  readonly disableLine = input<ChartsRadiusAxisProps['disableLine']>();
  /** MUI `disableTickLabel` prop. */
  readonly disableTickLabel = input<ChartsRadiusAxisProps['disableTickLabel']>();
  /** MUI `disableTicks` prop. */
  readonly disableTicks = input<ChartsRadiusAxisProps['disableTicks']>();
  /** MUI `label` prop. */
  readonly label = input<ChartsRadiusAxisProps['label']>();
  /** MUI `labelStyle` prop. */
  readonly labelStyle = input<ChartsRadiusAxisProps['labelStyle']>();
  /** MUI `maxRadius` prop. */
  readonly maxRadius = input<ChartsRadiusAxisProps['maxRadius']>();
  /** MUI `minRadius` prop. */
  readonly minRadius = input<ChartsRadiusAxisProps['minRadius']>();
  /** MUI `position` prop. */
  readonly position = input<ChartsRadiusAxisProps['position']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsRadiusAxisProps['sx']>();
  /** MUI `tickInterval` prop. */
  readonly tickInterval = input<ChartsRadiusAxisProps['tickInterval']>();
  /** MUI `tickLabelInterval` prop. */
  readonly tickLabelInterval = input<ChartsRadiusAxisProps['tickLabelInterval']>();
  /** MUI `tickLabelPlacement` prop. */
  readonly tickLabelPlacement = input<ChartsRadiusAxisProps['tickLabelPlacement']>();
  /** MUI `tickLabelPosition` prop. */
  readonly tickLabelPosition = input<ChartsRadiusAxisProps['tickLabelPosition']>();
  /** MUI `tickLabelStyle` prop. */
  readonly tickLabelStyle = input<ChartsRadiusAxisProps['tickLabelStyle']>();
  /** MUI `tickMaxStep` prop. */
  readonly tickMaxStep = input<ChartsRadiusAxisProps['tickMaxStep']>();
  /** MUI `tickMinStep` prop. */
  readonly tickMinStep = input<ChartsRadiusAxisProps['tickMinStep']>();
  /** MUI `tickNumber` prop. */
  readonly tickNumber = input<ChartsRadiusAxisProps['tickNumber']>();
  /** MUI `tickPlacement` prop. */
  readonly tickPlacement = input<ChartsRadiusAxisProps['tickPlacement']>();
  /** MUI `tickPosition` prop. */
  readonly tickPosition = input<ChartsRadiusAxisProps['tickPosition']>();
  /** MUI `tickSize` prop. */
  readonly tickSize = input<ChartsRadiusAxisProps['tickSize']>();
  /** MUI `tickSpacing` prop. */
  readonly tickSpacing = input<ChartsRadiusAxisProps['tickSpacing']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-radius-axis');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsRadiusAxis, {});
}
