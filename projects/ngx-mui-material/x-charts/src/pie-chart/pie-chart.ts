import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
  type InputSignal,
} from '@angular/core';
import { PieChart, type PieChartProps } from '@mui/x-charts/PieChart';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `PieChart`.
 *
 * @see https://mui.com/x/react-charts/pie/
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude children — SVG children: chart composition (stage 26, ADR 0009)
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-pie-chart',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPieChart {
  /** MUI `className` prop. */
  readonly className = input<PieChartProps['className']>();
  /** MUI `colors` prop. */
  readonly colors = input<PieChartProps['colors']>();
  /** MUI `dataset` prop. */
  readonly dataset = input<PieChartProps['dataset']>();
  /** MUI `desc` prop. */
  readonly desc = input<PieChartProps['desc']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation = input<PieChartProps['disableKeyboardNavigation']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<PieChartProps['experimentalFeatures']> =
    input<PieChartProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<PieChartProps['focusItemOnClick']>();
  /** MUI `height` prop. */
  readonly height = input<PieChartProps['height']>();
  /** MUI `hideLegend` prop. */
  readonly hideLegend = input<PieChartProps['hideLegend']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<PieChartProps['initialHiddenItems']>();
  /** MUI `loading` prop. */
  readonly loading = input<PieChartProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<PieChartProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<PieChartProps['margin']> = input<PieChartProps['margin']>();
  /** MUI `plugins` prop. */
  readonly plugins = input<PieChartProps['plugins']>();
  /** MUI `series` prop. */
  readonly series = input<PieChartProps['series']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<PieChartProps['seriesConfig']>();
  /** MUI `showToolbar` prop. */
  readonly showToolbar = input<PieChartProps['showToolbar']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<PieChartProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<PieChartProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<PieChartProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<PieChartProps['sx']>();
  /** MUI `theme` prop. */
  readonly theme = input<PieChartProps['theme']>();
  /** MUI `width` prop. */
  readonly width = input<PieChartProps['width']>();
  /** MUI `hiddenItems`, two-way: `[(hiddenItems)]`. */
  readonly hiddenItems = model<PieChartProps['hiddenItems']>();
  /** MUI `highlightedItem`, two-way: `[(highlightedItem)]`. */
  readonly highlightedItem = model<PieChartProps['highlightedItem']>();
  /** MUI `tooltipItem`, two-way: `[(tooltipItem)]`. */
  readonly tooltipItem = model<PieChartProps['tooltipItem']>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<PieChartProps['onItemClick']>>[1]>();

  readonly react = injectReactComponent(PieChart, {
    outputs: {
      highlightedItemChange: 'onHighlightChange',
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
