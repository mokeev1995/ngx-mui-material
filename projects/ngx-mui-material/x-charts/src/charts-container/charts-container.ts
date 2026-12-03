import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  type InputSignal,
  contentChildren,
} from '@angular/core';
import { ChartsContainer, type ChartsContainerProps } from '@mui/x-charts/ChartsContainer';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsContainer`: A data provider and a surface in one: it draws the plots and axes placed in it, in template order.
 *
 * @see https://mui.com/x/react-charts/composition/
 *
 * @example
 * ```html
 * <mui-charts-container [series]="series" [xAxis]="xAxis" [height]="260">
 *   <mui-bar-plot />
 *   <mui-charts-x-axis axisId="x" />
 * </mui-charts-container>
 * ```
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-charts-container',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(CHARTS_SURFACE_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsContainer {
  /** MUI `axesGap` prop. */
  readonly axesGap = input<ChartsContainerProps['axesGap']>();
  /** MUI `brushConfig` prop. */
  readonly brushConfig = input<ChartsContainerProps['brushConfig']>();
  /** MUI `className` prop. */
  readonly className = input<ChartsContainerProps['className']>();
  /** MUI `colors` prop. */
  readonly colors = input<ChartsContainerProps['colors']>();
  /** MUI `dataset` prop. */
  readonly dataset = input<ChartsContainerProps['dataset']>();
  /** MUI `desc` prop. */
  readonly desc = input<ChartsContainerProps['desc']>();
  /** MUI `disableAxisListener` prop. */
  readonly disableAxisListener = input<ChartsContainerProps['disableAxisListener']>();
  /** MUI `disableHitArea` prop. */
  readonly disableHitArea = input<ChartsContainerProps['disableHitArea']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation = input<ChartsContainerProps['disableKeyboardNavigation']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<ChartsContainerProps['experimentalFeatures']> =
    input<ChartsContainerProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<ChartsContainerProps['focusItemOnClick']>();
  /** MUI `height` prop. */
  readonly height = input<ChartsContainerProps['height']>();
  /** MUI `hitAreaRadius` prop. */
  readonly hitAreaRadius = input<ChartsContainerProps['hitAreaRadius']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<ChartsContainerProps['initialHiddenItems']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<ChartsContainerProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<ChartsContainerProps['margin']> =
    input<ChartsContainerProps['margin']>();
  /** MUI `plugins` prop. */
  readonly plugins = input<ChartsContainerProps['plugins']>();
  /** MUI `radiusAxis` prop. */
  readonly radiusAxis = input<ChartsContainerProps['radiusAxis']>();
  /** MUI `rotationAxis` prop. */
  readonly rotationAxis = input<ChartsContainerProps['rotationAxis']>();
  /** MUI `series` prop. */
  readonly series = input<ChartsContainerProps['series']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<ChartsContainerProps['seriesConfig']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<ChartsContainerProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChartsContainerProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChartsContainerProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsContainerProps['sx']>();
  /** MUI `theme` prop. */
  readonly theme = input<ChartsContainerProps['theme']>();
  /** MUI `width` prop. */
  readonly width = input<ChartsContainerProps['width']>();
  /** MUI `xAxis` prop. */
  readonly xAxis = input<ChartsContainerProps['xAxis']>();
  /** MUI `yAxis` prop. */
  readonly yAxis = input<ChartsContainerProps['yAxis']>();
  /** MUI `zAxis` prop. */
  readonly zAxis = input<ChartsContainerProps['zAxis']>();
  /**
   * MUI `hiddenItems`: set it to control the state, or bind `[(hiddenItems)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly hiddenItems: InputSignal<ChartsContainerProps['hiddenItems']> =
    input<ChartsContainerProps['hiddenItems']>();
  /** MUI `onHiddenItemsChange`. */
  readonly hiddenItemsChange =
    output<Parameters<NonNullable<ChartsContainerProps['onHiddenItemsChange']>>[0]>();
  /**
   * MUI `highlightedItem`: set it to control the state, or bind `[(highlightedItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedItem: InputSignal<ChartsContainerProps['highlightedItem']> =
    input<ChartsContainerProps['highlightedItem']>();
  /** MUI `onHighlightChange`. */
  readonly highlightedItemChange =
    output<Parameters<NonNullable<ChartsContainerProps['onHighlightChange']>>[0]>();
  /**
   * MUI `highlightedAxis`: set it to control the state, or bind `[(highlightedAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedAxis: InputSignal<ChartsContainerProps['highlightedAxis']> =
    input<ChartsContainerProps['highlightedAxis']>();
  /** MUI `onHighlightedAxisChange`. */
  readonly highlightedAxisChange =
    output<Parameters<NonNullable<ChartsContainerProps['onHighlightedAxisChange']>>[0]>();
  /**
   * MUI `tooltipAxis`: set it to control the state, or bind `[(tooltipAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipAxis: InputSignal<ChartsContainerProps['tooltipAxis']> =
    input<ChartsContainerProps['tooltipAxis']>();
  /** MUI `onTooltipAxisChange`. */
  readonly tooltipAxisChange =
    output<Parameters<NonNullable<ChartsContainerProps['onTooltipAxisChange']>>[0]>();
  /**
   * MUI `tooltipItem`: set it to control the state, or bind `[(tooltipItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipItem: InputSignal<ChartsContainerProps['tooltipItem']> =
    input<ChartsContainerProps['tooltipItem']>();
  /** MUI `onTooltipItemChange`. */
  readonly tooltipItemChange =
    output<Parameters<NonNullable<ChartsContainerProps['onTooltipItemChange']>>[0]>();
  /** MUI `onAxisClick`. */
  readonly axisClick = output<Parameters<NonNullable<ChartsContainerProps['onAxisClick']>>[1]>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<ChartsContainerProps['onItemClick']>>[1]>();

  private readonly collector = ɵinjectCollector(CHARTS_SURFACE_COLLECTOR);

  private readonly parts = contentChildren(CHARTS_SURFACE_CHILD, { descendants: true });

  readonly react = injectReactComponent(ChartsContainer, {
    outputs: {
      highlightedItemChange: 'onHighlightChange',
      axisClick: { prop: 'onAxisClick', map: ɵsecondArgument },
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.parts().map((part) => part.child),
      ),
    }),
  });
}
