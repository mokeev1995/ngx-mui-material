import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsXAxis } from '@mui/x-charts/ChartsXAxis';
import type { ChartsXAxisProps } from '@mui/x-charts/models';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
  ɵrequireChartsSurface,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsXAxis`: The horizontal axis.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-charts-x-axis',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: CHARTS_SURFACE_CHILD, useExisting: MuiChartsXAxis }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsXAxis {
  /** MUI `axis` prop. */
  readonly axis = input<ChartsXAxisProps['axis']>();
  /** MUI `axisId` prop. */
  readonly axisId = input<ChartsXAxisProps['axisId']>();
  /** MUI `classes` prop. */
  readonly classes = input<ChartsXAxisProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChartsXAxisProps['className']>();
  /** MUI `disableLine` prop. */
  readonly disableLine = input<ChartsXAxisProps['disableLine']>();
  /** MUI `disableTicks` prop. */
  readonly disableTicks = input<ChartsXAxisProps['disableTicks']>();
  /** MUI `label` prop. */
  readonly label = input<ChartsXAxisProps['label']>();
  /** MUI `labelStyle` prop. */
  readonly labelStyle = input<ChartsXAxisProps['labelStyle']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChartsXAxisProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChartsXAxisProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsXAxisProps['sx']>();
  /** MUI `tickInterval` prop. */
  readonly tickInterval = input<ChartsXAxisProps['tickInterval']>();
  /** MUI `tickLabelInterval` prop. */
  readonly tickLabelInterval = input<ChartsXAxisProps['tickLabelInterval']>();
  /** MUI `tickLabelMinGap` prop. */
  readonly tickLabelMinGap = input<ChartsXAxisProps['tickLabelMinGap']>();
  /** MUI `tickLabelPlacement` prop. */
  readonly tickLabelPlacement = input<ChartsXAxisProps['tickLabelPlacement']>();
  /** MUI `tickLabelStyle` prop. */
  readonly tickLabelStyle = input<ChartsXAxisProps['tickLabelStyle']>();
  /** MUI `tickMaxStep` prop. */
  readonly tickMaxStep = input<ChartsXAxisProps['tickMaxStep']>();
  /** MUI `tickMinStep` prop. */
  readonly tickMinStep = input<ChartsXAxisProps['tickMinStep']>();
  /** MUI `tickNumber` prop. */
  readonly tickNumber = input<ChartsXAxisProps['tickNumber']>();
  /** MUI `tickPlacement` prop. */
  readonly tickPlacement = input<ChartsXAxisProps['tickPlacement']>();
  /** MUI `tickSize` prop. */
  readonly tickSize = input<ChartsXAxisProps['tickSize']>();
  /** MUI `tickSpacing` prop. */
  readonly tickSpacing = input<ChartsXAxisProps['tickSpacing']>();

  // Before `child`: outside the surface, a clear error instead of React's.
  private readonly inSurface = ɵrequireChartsSurface('mui-charts-x-axis');

  readonly child = ɵcollectableChild(CHARTS_SURFACE_COLLECTOR, ChartsXAxis, {});
}
