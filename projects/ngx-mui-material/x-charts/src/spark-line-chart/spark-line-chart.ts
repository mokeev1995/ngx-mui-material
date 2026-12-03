import { ChangeDetectionStrategy, Component, input, output, type InputSignal } from '@angular/core';
import { SparkLineChart, type SparkLineChartProps } from '@mui/x-charts/SparkLineChart';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `SparkLineChart`.
 *
 * @see https://mui.com/x/react-charts/sparkline/
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude children — SVG children: chart composition (stage 26, ADR 0009)
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-spark-line-chart',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSparkLineChart {
  /** MUI `area` prop. */
  readonly area = input<SparkLineChartProps['area']>();
  /** MUI `axisHighlight` prop. */
  readonly axisHighlight = input<SparkLineChartProps['axisHighlight']>();
  /** MUI `baseline` prop. */
  readonly baseline = input<SparkLineChartProps['baseline']>();
  /** MUI `brushConfig` prop. */
  readonly brushConfig = input<SparkLineChartProps['brushConfig']>();
  /** MUI `className` prop. */
  readonly className = input<SparkLineChartProps['className']>();
  /** MUI `clipAreaOffset` prop. */
  readonly clipAreaOffset = input<SparkLineChartProps['clipAreaOffset']>();
  /** MUI `color` prop. */
  readonly color = input<SparkLineChartProps['color']>();
  /** MUI `curve` prop. */
  readonly curve = input<SparkLineChartProps['curve']>();
  /** MUI `data` prop. */
  readonly data = input<SparkLineChartProps['data']>();
  /** MUI `dataset` prop. */
  readonly dataset = input<SparkLineChartProps['dataset']>();
  /** MUI `desc` prop. */
  readonly desc = input<SparkLineChartProps['desc']>();
  /** MUI `disableAxisListener` prop. */
  readonly disableAxisListener = input<SparkLineChartProps['disableAxisListener']>();
  /** MUI `disableClipping` prop. */
  readonly disableClipping = input<SparkLineChartProps['disableClipping']>();
  /** MUI `disableHitArea` prop. */
  readonly disableHitArea = input<SparkLineChartProps['disableHitArea']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation = input<SparkLineChartProps['disableKeyboardNavigation']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<SparkLineChartProps['experimentalFeatures']> =
    input<SparkLineChartProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<SparkLineChartProps['focusItemOnClick']>();
  /** MUI `height` prop. */
  readonly height = input<SparkLineChartProps['height']>();
  /** MUI `hitAreaRadius` prop. */
  readonly hitAreaRadius = input<SparkLineChartProps['hitAreaRadius']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<SparkLineChartProps['initialHiddenItems']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<SparkLineChartProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<SparkLineChartProps['margin']> =
    input<SparkLineChartProps['margin']>();
  /** MUI `plotType` prop. */
  readonly plotType = input<SparkLineChartProps['plotType']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<SparkLineChartProps['seriesConfig']>();
  /** MUI `showHighlight` prop. */
  readonly showHighlight = input<SparkLineChartProps['showHighlight']>();
  /** MUI `showTooltip` prop. */
  readonly showTooltip = input<SparkLineChartProps['showTooltip']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<SparkLineChartProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<SparkLineChartProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<SparkLineChartProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<SparkLineChartProps['sx']>();
  /** MUI `theme` prop. */
  readonly theme = input<SparkLineChartProps['theme']>();
  /** MUI `valueFormatter` prop. */
  readonly valueFormatter = input<SparkLineChartProps['valueFormatter']>();
  /** MUI `width` prop. */
  readonly width = input<SparkLineChartProps['width']>();
  /** MUI `xAxis` prop. */
  readonly xAxis = input<SparkLineChartProps['xAxis']>();
  /** MUI `yAxis` prop. */
  readonly yAxis = input<SparkLineChartProps['yAxis']>();
  /**
   * MUI `hiddenItems`: set it to control the state, or bind `[(hiddenItems)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly hiddenItems: InputSignal<SparkLineChartProps['hiddenItems']> =
    input<SparkLineChartProps['hiddenItems']>();
  /** MUI `onHiddenItemsChange`. */
  readonly hiddenItemsChange =
    output<Parameters<NonNullable<SparkLineChartProps['onHiddenItemsChange']>>[0]>();
  /**
   * MUI `highlightedItem`: set it to control the state, or bind `[(highlightedItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedItem: InputSignal<SparkLineChartProps['highlightedItem']> =
    input<SparkLineChartProps['highlightedItem']>();
  /** MUI `onHighlightChange`. */
  readonly highlightedItemChange =
    output<Parameters<NonNullable<SparkLineChartProps['onHighlightChange']>>[0]>();
  /**
   * MUI `highlightedAxis`: set it to control the state, or bind `[(highlightedAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedAxis: InputSignal<SparkLineChartProps['highlightedAxis']> =
    input<SparkLineChartProps['highlightedAxis']>();
  /** MUI `onHighlightedAxisChange`. */
  readonly highlightedAxisChange =
    output<Parameters<NonNullable<SparkLineChartProps['onHighlightedAxisChange']>>[0]>();
  /**
   * MUI `tooltipAxis`: set it to control the state, or bind `[(tooltipAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipAxis: InputSignal<SparkLineChartProps['tooltipAxis']> =
    input<SparkLineChartProps['tooltipAxis']>();
  /** MUI `onTooltipAxisChange`. */
  readonly tooltipAxisChange =
    output<Parameters<NonNullable<SparkLineChartProps['onTooltipAxisChange']>>[0]>();
  /**
   * MUI `tooltipItem`: set it to control the state, or bind `[(tooltipItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipItem: InputSignal<SparkLineChartProps['tooltipItem']> =
    input<SparkLineChartProps['tooltipItem']>();
  /** MUI `onTooltipItemChange`. */
  readonly tooltipItemChange =
    output<Parameters<NonNullable<SparkLineChartProps['onTooltipItemChange']>>[0]>();
  /** MUI `onAxisClick`. */
  readonly axisClick = output<Parameters<NonNullable<SparkLineChartProps['onAxisClick']>>[1]>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<SparkLineChartProps['onItemClick']>>[1]>();

  readonly react = injectReactComponent(SparkLineChart, {
    outputs: {
      highlightedItemChange: 'onHighlightChange',
      axisClick: { prop: 'onAxisClick', map: ɵsecondArgument },
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
