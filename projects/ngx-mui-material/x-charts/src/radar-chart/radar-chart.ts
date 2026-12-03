import { ChangeDetectionStrategy, Component, input, output, type InputSignal } from '@angular/core';
import { RadarChart, type RadarChartProps } from '@mui/x-charts/RadarChart';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `RadarChart`.
 *
 * @see https://mui.com/x/react-charts/radar/
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude children — SVG children: chart composition (stage 26, ADR 0009)
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-radar-chart',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiRadarChart {
  /** MUI `className` prop. */
  readonly className = input<RadarChartProps['className']>();
  /** MUI `colors` prop. */
  readonly colors = input<RadarChartProps['colors']>();
  /** MUI `desc` prop. */
  readonly desc = input<RadarChartProps['desc']>();
  /** MUI `disableAxisListener` prop. */
  readonly disableAxisListener = input<RadarChartProps['disableAxisListener']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation = input<RadarChartProps['disableKeyboardNavigation']>();
  /** MUI `divisions` prop. */
  readonly divisions = input<RadarChartProps['divisions']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<RadarChartProps['experimentalFeatures']> =
    input<RadarChartProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<RadarChartProps['focusItemOnClick']>();
  /** MUI `height` prop. */
  readonly height = input<RadarChartProps['height']>();
  /** MUI `hideLegend` prop. */
  readonly hideLegend = input<RadarChartProps['hideLegend']>();
  /** MUI `highlight` prop. */
  readonly highlight = input<RadarChartProps['highlight']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<RadarChartProps['initialHiddenItems']>();
  /** MUI `loading` prop. */
  readonly loading = input<RadarChartProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<RadarChartProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<RadarChartProps['margin']> = input<RadarChartProps['margin']>();
  /** MUI `radar` prop. */
  readonly radar: InputSignal<RadarChartProps['radar'] | undefined> =
    input<RadarChartProps['radar']>();
  /** MUI `series` prop. */
  readonly series = input<RadarChartProps['series']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<RadarChartProps['seriesConfig']>();
  /** MUI `shape` prop. */
  readonly shape = input<RadarChartProps['shape']>();
  /** MUI `showToolbar` prop. */
  readonly showToolbar = input<RadarChartProps['showToolbar']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<RadarChartProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<RadarChartProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<RadarChartProps['slots']>();
  /** MUI `stripeColor` prop. */
  readonly stripeColor = input<RadarChartProps['stripeColor']>();
  /** MUI `sx` prop. */
  readonly sx = input<RadarChartProps['sx']>();
  /** MUI `theme` prop. */
  readonly theme = input<RadarChartProps['theme']>();
  /** MUI `width` prop. */
  readonly width = input<RadarChartProps['width']>();
  /**
   * MUI `hiddenItems`: set it to control the state, or bind `[(hiddenItems)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly hiddenItems: InputSignal<RadarChartProps['hiddenItems']> =
    input<RadarChartProps['hiddenItems']>();
  /** MUI `onHiddenItemsChange`. */
  readonly hiddenItemsChange =
    output<Parameters<NonNullable<RadarChartProps['onHiddenItemsChange']>>[0]>();
  /**
   * MUI `highlightedItem`: set it to control the state, or bind `[(highlightedItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedItem: InputSignal<RadarChartProps['highlightedItem']> =
    input<RadarChartProps['highlightedItem']>();
  /** MUI `onHighlightChange`. */
  readonly highlightedItemChange =
    output<Parameters<NonNullable<RadarChartProps['onHighlightChange']>>[0]>();
  /**
   * MUI `tooltipItem`: set it to control the state, or bind `[(tooltipItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipItem: InputSignal<RadarChartProps['tooltipItem']> =
    input<RadarChartProps['tooltipItem']>();
  /** MUI `onTooltipItemChange`. */
  readonly tooltipItemChange =
    output<Parameters<NonNullable<RadarChartProps['onTooltipItemChange']>>[0]>();
  /** MUI `onAreaClick`. */
  readonly areaClick = output<Parameters<NonNullable<RadarChartProps['onAreaClick']>>[1]>();
  /** MUI `onAxisClick`. */
  readonly axisClick = output<Parameters<NonNullable<RadarChartProps['onAxisClick']>>[1]>();
  /** MUI `onMarkClick`. */
  readonly markClick = output<Parameters<NonNullable<RadarChartProps['onMarkClick']>>[1]>();

  readonly react = injectReactComponent(RadarChart, {
    outputs: {
      highlightedItemChange: 'onHighlightChange',
      areaClick: { prop: 'onAreaClick', map: ɵsecondArgument },
      axisClick: { prop: 'onAxisClick', map: ɵsecondArgument },
      markClick: { prop: 'onMarkClick', map: ɵsecondArgument },
    },
  });
}
