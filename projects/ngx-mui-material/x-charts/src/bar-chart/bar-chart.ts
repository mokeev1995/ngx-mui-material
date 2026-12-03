import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
  type InputSignal,
} from '@angular/core';
import { BarChart, type BarChartProps } from '@mui/x-charts/BarChart';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `BarChart`.
 *
 * @see https://mui.com/x/react-charts/bars/
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude children — SVG children: chart composition (stage 26, ADR 0009)
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-bar-chart',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiBarChart {
  /** MUI `axesGap` prop. */
  readonly axesGap = input<BarChartProps['axesGap']>();
  /** MUI `axisHighlight` prop. */
  readonly axisHighlight = input<BarChartProps['axisHighlight']>();
  /** MUI `borderRadius` prop. */
  readonly borderRadius = input<BarChartProps['borderRadius']>();
  /** MUI `brushConfig` prop. */
  readonly brushConfig = input<BarChartProps['brushConfig']>();
  /** MUI `className` prop. */
  readonly className = input<BarChartProps['className']>();
  /** MUI `colors` prop. */
  readonly colors = input<BarChartProps['colors']>();
  /** MUI `dataset` prop. */
  readonly dataset = input<BarChartProps['dataset']>();
  /** MUI `desc` prop. */
  readonly desc = input<BarChartProps['desc']>();
  /** MUI `disableAxisListener` prop. */
  readonly disableAxisListener = input<BarChartProps['disableAxisListener']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation = input<BarChartProps['disableKeyboardNavigation']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<BarChartProps['experimentalFeatures']> =
    input<BarChartProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<BarChartProps['focusItemOnClick']>();
  /** MUI `grid` prop. */
  readonly grid = input<BarChartProps['grid']>();
  /** MUI `height` prop. */
  readonly height = input<BarChartProps['height']>();
  /** MUI `hideLegend` prop. */
  readonly hideLegend = input<BarChartProps['hideLegend']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<BarChartProps['initialHiddenItems']>();
  /** MUI `layout` prop. */
  readonly layout = input<BarChartProps['layout']>();
  /** MUI `loading` prop. */
  readonly loading = input<BarChartProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<BarChartProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<BarChartProps['margin']> = input<BarChartProps['margin']>();
  /** MUI `renderer` prop. */
  readonly renderer = input<BarChartProps['renderer']>();
  /** MUI `series` prop. */
  readonly series = input<BarChartProps['series']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<BarChartProps['seriesConfig']>();
  /** MUI `showToolbar` prop. */
  readonly showToolbar = input<BarChartProps['showToolbar']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<BarChartProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<BarChartProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<BarChartProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<BarChartProps['sx']>();
  /** MUI `theme` prop. */
  readonly theme = input<BarChartProps['theme']>();
  /** MUI `width` prop. */
  readonly width = input<BarChartProps['width']>();
  /** MUI `xAxis` prop. */
  readonly xAxis = input<BarChartProps['xAxis']>();
  /** MUI `yAxis` prop. */
  readonly yAxis = input<BarChartProps['yAxis']>();
  /** MUI `hiddenItems`, two-way: `[(hiddenItems)]`. */
  readonly hiddenItems = model<BarChartProps['hiddenItems']>();
  /** MUI `highlightedItem`, two-way: `[(highlightedItem)]`. */
  readonly highlightedItem = model<BarChartProps['highlightedItem']>();
  /** MUI `highlightedAxis`, two-way: `[(highlightedAxis)]`. */
  readonly highlightedAxis = model<BarChartProps['highlightedAxis']>();
  /** MUI `tooltipAxis`, two-way: `[(tooltipAxis)]`. */
  readonly tooltipAxis = model<BarChartProps['tooltipAxis']>();
  /** MUI `tooltipItem`, two-way: `[(tooltipItem)]`. */
  readonly tooltipItem = model<BarChartProps['tooltipItem']>();
  /** MUI `onAxisClick`. */
  readonly axisClick = output<Parameters<NonNullable<BarChartProps['onAxisClick']>>[1]>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<BarChartProps['onItemClick']>>[1]>();

  readonly react = injectReactComponent(BarChart, {
    outputs: {
      highlightedItemChange: 'onHighlightChange',
      axisClick: { prop: 'onAxisClick', map: ɵsecondArgument },
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
