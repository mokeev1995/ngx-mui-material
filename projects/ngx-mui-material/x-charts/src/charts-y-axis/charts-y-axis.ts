import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsYAxis } from '@mui/x-charts/ChartsYAxis';
import type { ChartsYAxisProps } from '@mui/x-charts/models';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsYAxis`: The vertical axis.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-charts-y-axis',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsYAxis }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsYAxis {
  /** MUI `axis` prop. */
  readonly axis = input<ChartsYAxisProps['axis']>();
  /** MUI `axisId` prop. */
  readonly axisId = input<ChartsYAxisProps['axisId']>();
  /** MUI `classes` prop. */
  readonly classes = input<ChartsYAxisProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChartsYAxisProps['className']>();
  /** MUI `disableLine` prop. */
  readonly disableLine = input<ChartsYAxisProps['disableLine']>();
  /** MUI `disableTicks` prop. */
  readonly disableTicks = input<ChartsYAxisProps['disableTicks']>();
  /** MUI `label` prop. */
  readonly label = input<ChartsYAxisProps['label']>();
  /** MUI `labelStyle` prop. */
  readonly labelStyle = input<ChartsYAxisProps['labelStyle']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChartsYAxisProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChartsYAxisProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsYAxisProps['sx']>();
  /** MUI `tickInterval` prop. */
  readonly tickInterval = input<ChartsYAxisProps['tickInterval']>();
  /** MUI `tickLabelInterval` prop. */
  readonly tickLabelInterval = input<ChartsYAxisProps['tickLabelInterval']>();
  /** MUI `tickLabelPlacement` prop. */
  readonly tickLabelPlacement = input<ChartsYAxisProps['tickLabelPlacement']>();
  /** MUI `tickLabelStyle` prop. */
  readonly tickLabelStyle = input<ChartsYAxisProps['tickLabelStyle']>();
  /** MUI `tickMaxStep` prop. */
  readonly tickMaxStep = input<ChartsYAxisProps['tickMaxStep']>();
  /** MUI `tickMinStep` prop. */
  readonly tickMinStep = input<ChartsYAxisProps['tickMinStep']>();
  /** MUI `tickNumber` prop. */
  readonly tickNumber = input<ChartsYAxisProps['tickNumber']>();
  /** MUI `tickPlacement` prop. */
  readonly tickPlacement = input<ChartsYAxisProps['tickPlacement']>();
  /** MUI `tickSize` prop. */
  readonly tickSize = input<ChartsYAxisProps['tickSize']>();
  /** MUI `tickSpacing` prop. */
  readonly tickSpacing = input<ChartsYAxisProps['tickSpacing']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-y-axis');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsYAxis, {});
}
