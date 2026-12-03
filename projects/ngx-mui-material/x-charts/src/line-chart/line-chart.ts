import { ChangeDetectionStrategy, Component, input, output, type InputSignal } from '@angular/core';
import { LineChart, type LineChartProps } from '@mui/x-charts/LineChart';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `LineChart`.
 *
 * @see https://mui.com/x/react-charts/lines/
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude children — SVG children: chart composition (stage 26, ADR 0009)
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-line-chart',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiLineChart {
  /** MUI `axesGap` prop. */
  readonly axesGap = input<LineChartProps['axesGap']>();
  /** MUI `axisHighlight` prop. */
  readonly axisHighlight = input<LineChartProps['axisHighlight']>();
  /** MUI `brushConfig` prop. */
  readonly brushConfig = input<LineChartProps['brushConfig']>();
  /** MUI `className` prop. */
  readonly className = input<LineChartProps['className']>();
  /** MUI `colors` prop. */
  readonly colors = input<LineChartProps['colors']>();
  /** MUI `dataset` prop. */
  readonly dataset = input<LineChartProps['dataset']>();
  /** MUI `desc` prop. */
  readonly desc = input<LineChartProps['desc']>();
  /** MUI `disableAxisListener` prop. */
  readonly disableAxisListener = input<LineChartProps['disableAxisListener']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation = input<LineChartProps['disableKeyboardNavigation']>();
  /** MUI `disableLineItemHighlight` prop. */
  readonly disableLineItemHighlight = input<LineChartProps['disableLineItemHighlight']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<LineChartProps['experimentalFeatures']> =
    input<LineChartProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<LineChartProps['focusItemOnClick']>();
  /** MUI `grid` prop. */
  readonly grid = input<LineChartProps['grid']>();
  /** MUI `height` prop. */
  readonly height = input<LineChartProps['height']>();
  /** MUI `hideLegend` prop. */
  readonly hideLegend = input<LineChartProps['hideLegend']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<LineChartProps['initialHiddenItems']>();
  /** MUI `loading` prop. */
  readonly loading = input<LineChartProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<LineChartProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<LineChartProps['margin']> = input<LineChartProps['margin']>();
  /** MUI `series` prop. */
  readonly series = input<LineChartProps['series']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<LineChartProps['seriesConfig']>();
  /** MUI `showToolbar` prop. */
  readonly showToolbar = input<LineChartProps['showToolbar']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<LineChartProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<LineChartProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<LineChartProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<LineChartProps['sx']>();
  /** MUI `theme` prop. */
  readonly theme = input<LineChartProps['theme']>();
  /** MUI `width` prop. */
  readonly width = input<LineChartProps['width']>();
  /** MUI `xAxis` prop. */
  readonly xAxis = input<LineChartProps['xAxis']>();
  /** MUI `yAxis` prop. */
  readonly yAxis = input<LineChartProps['yAxis']>();
  /**
   * MUI `hiddenItems`: set it to control the state, or bind `[(hiddenItems)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly hiddenItems: InputSignal<LineChartProps['hiddenItems']> =
    input<LineChartProps['hiddenItems']>();
  /** MUI `onHiddenItemsChange`. */
  readonly hiddenItemsChange =
    output<Parameters<NonNullable<LineChartProps['onHiddenItemsChange']>>[0]>();
  /**
   * MUI `highlightedItem`: set it to control the state, or bind `[(highlightedItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedItem: InputSignal<LineChartProps['highlightedItem']> =
    input<LineChartProps['highlightedItem']>();
  /** MUI `onHighlightChange`. */
  readonly highlightedItemChange =
    output<Parameters<NonNullable<LineChartProps['onHighlightChange']>>[0]>();
  /**
   * MUI `highlightedAxis`: set it to control the state, or bind `[(highlightedAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedAxis: InputSignal<LineChartProps['highlightedAxis']> =
    input<LineChartProps['highlightedAxis']>();
  /** MUI `onHighlightedAxisChange`. */
  readonly highlightedAxisChange =
    output<Parameters<NonNullable<LineChartProps['onHighlightedAxisChange']>>[0]>();
  /**
   * MUI `tooltipAxis`: set it to control the state, or bind `[(tooltipAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipAxis: InputSignal<LineChartProps['tooltipAxis']> =
    input<LineChartProps['tooltipAxis']>();
  /** MUI `onTooltipAxisChange`. */
  readonly tooltipAxisChange =
    output<Parameters<NonNullable<LineChartProps['onTooltipAxisChange']>>[0]>();
  /**
   * MUI `tooltipItem`: set it to control the state, or bind `[(tooltipItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipItem: InputSignal<LineChartProps['tooltipItem']> =
    input<LineChartProps['tooltipItem']>();
  /** MUI `onTooltipItemChange`. */
  readonly tooltipItemChange =
    output<Parameters<NonNullable<LineChartProps['onTooltipItemChange']>>[0]>();
  /** MUI `onAreaClick`. */
  readonly areaClick = output<Parameters<NonNullable<LineChartProps['onAreaClick']>>[1]>();
  /** MUI `onAxisClick`. */
  readonly axisClick = output<Parameters<NonNullable<LineChartProps['onAxisClick']>>[1]>();
  /** MUI `onLineClick`. */
  readonly lineClick = output<Parameters<NonNullable<LineChartProps['onLineClick']>>[1]>();
  /** MUI `onMarkClick`. */
  readonly markClick = output<Parameters<NonNullable<LineChartProps['onMarkClick']>>[1]>();

  readonly react = injectReactComponent(LineChart, {
    outputs: {
      highlightedItemChange: 'onHighlightChange',
      areaClick: { prop: 'onAreaClick', map: ɵsecondArgument },
      axisClick: { prop: 'onAxisClick', map: ɵsecondArgument },
      lineClick: { prop: 'onLineClick', map: ɵsecondArgument },
      markClick: { prop: 'onMarkClick', map: ɵsecondArgument },
    },
  });
}
