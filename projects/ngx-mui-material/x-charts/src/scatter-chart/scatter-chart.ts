import { ChangeDetectionStrategy, Component, input, output, type InputSignal } from '@angular/core';
import { ScatterChart, type ScatterChartProps } from '@mui/x-charts/ScatterChart';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ScatterChart`.
 *
 * @see https://mui.com/x/react-charts/scatter/
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude children — SVG children: chart composition (stage 26, ADR 0009)
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-scatter-chart',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiScatterChart {
  /** MUI `axesGap` prop. */
  readonly axesGap = input<ScatterChartProps['axesGap']>();
  /** MUI `axisHighlight` prop. */
  readonly axisHighlight = input<ScatterChartProps['axisHighlight']>();
  /** MUI `brushConfig` prop. */
  readonly brushConfig = input<ScatterChartProps['brushConfig']>();
  /** MUI `className` prop. */
  readonly className = input<ScatterChartProps['className']>();
  /** MUI `colors` prop. */
  readonly colors = input<ScatterChartProps['colors']>();
  /** MUI `dataset` prop. */
  readonly dataset = input<ScatterChartProps['dataset']>();
  /** MUI `desc` prop. */
  readonly desc = input<ScatterChartProps['desc']>();
  /** MUI `disableAxisListener` prop. */
  readonly disableAxisListener = input<ScatterChartProps['disableAxisListener']>();
  /** MUI `disableClosestPoint` prop. */
  readonly disableClosestPoint = input<ScatterChartProps['disableClosestPoint']>();
  /** MUI `disableHitArea` prop. */
  readonly disableHitArea = input<ScatterChartProps['disableHitArea']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation = input<ScatterChartProps['disableKeyboardNavigation']>();
  /** MUI `disableVoronoi` prop. */
  readonly disableVoronoi = input<ScatterChartProps['disableVoronoi']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<ScatterChartProps['experimentalFeatures']> =
    input<ScatterChartProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<ScatterChartProps['focusItemOnClick']>();
  /** MUI `grid` prop. */
  readonly grid = input<ScatterChartProps['grid']>();
  /** MUI `height` prop. */
  readonly height = input<ScatterChartProps['height']>();
  /** MUI `hideLegend` prop. */
  readonly hideLegend = input<ScatterChartProps['hideLegend']>();
  /** MUI `hitAreaRadius` prop. */
  readonly hitAreaRadius = input<ScatterChartProps['hitAreaRadius']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<ScatterChartProps['initialHiddenItems']>();
  /** MUI `loading` prop. */
  readonly loading = input<ScatterChartProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<ScatterChartProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<ScatterChartProps['margin']> = input<ScatterChartProps['margin']>();
  /** MUI `renderer` prop. */
  readonly renderer = input<ScatterChartProps['renderer']>();
  /** MUI `series` prop. */
  readonly series = input<ScatterChartProps['series']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<ScatterChartProps['seriesConfig']>();
  /** MUI `showToolbar` prop. */
  readonly showToolbar = input<ScatterChartProps['showToolbar']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<ScatterChartProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ScatterChartProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ScatterChartProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ScatterChartProps['sx']>();
  /** MUI `theme` prop. */
  readonly theme = input<ScatterChartProps['theme']>();
  /** MUI `width` prop. */
  readonly width = input<ScatterChartProps['width']>();
  /** MUI `xAxis` prop. */
  readonly xAxis = input<ScatterChartProps['xAxis']>();
  /** MUI `yAxis` prop. */
  readonly yAxis = input<ScatterChartProps['yAxis']>();
  /** MUI `zAxis` prop. */
  readonly zAxis = input<ScatterChartProps['zAxis']>();
  /**
   * MUI `hiddenItems`: set it to control the state, or bind `[(hiddenItems)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly hiddenItems: InputSignal<ScatterChartProps['hiddenItems']> =
    input<ScatterChartProps['hiddenItems']>();
  /** MUI `onHiddenItemsChange`. */
  readonly hiddenItemsChange =
    output<Parameters<NonNullable<ScatterChartProps['onHiddenItemsChange']>>[0]>();
  /**
   * MUI `highlightedItem`: set it to control the state, or bind `[(highlightedItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedItem: InputSignal<ScatterChartProps['highlightedItem']> =
    input<ScatterChartProps['highlightedItem']>();
  /** MUI `onHighlightChange`. */
  readonly highlightedItemChange =
    output<Parameters<NonNullable<ScatterChartProps['onHighlightChange']>>[0]>();
  /**
   * MUI `tooltipAxis`: set it to control the state, or bind `[(tooltipAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipAxis: InputSignal<ScatterChartProps['tooltipAxis']> =
    input<ScatterChartProps['tooltipAxis']>();
  /** MUI `onTooltipAxisChange`. */
  readonly tooltipAxisChange =
    output<Parameters<NonNullable<ScatterChartProps['onTooltipAxisChange']>>[0]>();
  /**
   * MUI `tooltipItem`: set it to control the state, or bind `[(tooltipItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipItem: InputSignal<ScatterChartProps['tooltipItem']> =
    input<ScatterChartProps['tooltipItem']>();
  /** MUI `onTooltipItemChange`. */
  readonly tooltipItemChange =
    output<Parameters<NonNullable<ScatterChartProps['onTooltipItemChange']>>[0]>();
  /** MUI `onAxisClick`. */
  readonly axisClick = output<Parameters<NonNullable<ScatterChartProps['onAxisClick']>>[1]>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<ScatterChartProps['onItemClick']>>[1]>();

  readonly react = injectReactComponent(ScatterChart, {
    outputs: {
      highlightedItemChange: 'onHighlightChange',
      axisClick: { prop: 'onAxisClick', map: ɵsecondArgument },
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
