import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsRotationAxis, type ChartsRotationAxisProps } from '@mui/x-charts/ChartsRotationAxis';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsRotationAxis`: The axis around the circle.
 *
 * @see https://mui.com/x/react-charts/radial-axes/
 */
@Component({
  selector: 'mui-charts-rotation-axis',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsRotationAxis }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsRotationAxis {
  /** MUI `axis` prop. */
  readonly axis = input<ChartsRotationAxisProps['axis']>();
  /** MUI `axisId` prop. */
  readonly axisId = input<ChartsRotationAxisProps['axisId']>();
  /** MUI `classes` prop. */
  readonly classes = input<ChartsRotationAxisProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChartsRotationAxisProps['className']>();
  /** MUI `disableLine` prop. */
  readonly disableLine = input<ChartsRotationAxisProps['disableLine']>();
  /** MUI `disableTickLabel` prop. */
  readonly disableTickLabel = input<ChartsRotationAxisProps['disableTickLabel']>();
  /** MUI `disableTicks` prop. */
  readonly disableTicks = input<ChartsRotationAxisProps['disableTicks']>();
  /** MUI `endAngle` prop. */
  readonly endAngle = input<ChartsRotationAxisProps['endAngle']>();
  /** MUI `label` prop. */
  readonly label = input<ChartsRotationAxisProps['label']>();
  /** MUI `labelGap` prop. */
  readonly labelGap = input<ChartsRotationAxisProps['labelGap']>();
  /** MUI `labelStyle` prop. */
  readonly labelStyle = input<ChartsRotationAxisProps['labelStyle']>();
  /** MUI `position` prop. */
  readonly position = input<ChartsRotationAxisProps['position']>();
  /** MUI `startAngle` prop. */
  readonly startAngle = input<ChartsRotationAxisProps['startAngle']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsRotationAxisProps['sx']>();
  /** MUI `tickInterval` prop. */
  readonly tickInterval = input<ChartsRotationAxisProps['tickInterval']>();
  /** MUI `tickLabelInterval` prop. */
  readonly tickLabelInterval = input<ChartsRotationAxisProps['tickLabelInterval']>();
  /** MUI `tickLabelPlacement` prop. */
  readonly tickLabelPlacement = input<ChartsRotationAxisProps['tickLabelPlacement']>();
  /** MUI `tickLabelPosition` prop. */
  readonly tickLabelPosition = input<ChartsRotationAxisProps['tickLabelPosition']>();
  /** MUI `tickLabelStyle` prop. */
  readonly tickLabelStyle = input<ChartsRotationAxisProps['tickLabelStyle']>();
  /** MUI `tickMaxStep` prop. */
  readonly tickMaxStep = input<ChartsRotationAxisProps['tickMaxStep']>();
  /** MUI `tickMinStep` prop. */
  readonly tickMinStep = input<ChartsRotationAxisProps['tickMinStep']>();
  /** MUI `tickNumber` prop. */
  readonly tickNumber = input<ChartsRotationAxisProps['tickNumber']>();
  /** MUI `tickPlacement` prop. */
  readonly tickPlacement = input<ChartsRotationAxisProps['tickPlacement']>();
  /** MUI `tickPosition` prop. */
  readonly tickPosition = input<ChartsRotationAxisProps['tickPosition']>();
  /** MUI `tickSize` prop. */
  readonly tickSize = input<ChartsRotationAxisProps['tickSize']>();
  /** MUI `tickSpacing` prop. */
  readonly tickSpacing = input<ChartsRotationAxisProps['tickSpacing']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-rotation-axis');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsRotationAxis, {});
}
