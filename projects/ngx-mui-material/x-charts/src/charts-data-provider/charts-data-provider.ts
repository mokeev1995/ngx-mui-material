import type { FunctionComponent } from 'react';
import { ChangeDetectionStrategy, Component, input, output, type InputSignal } from '@angular/core';
import { ChartsDataProvider, type ChartsDataProviderProps } from '@mui/x-charts/ChartsDataProvider';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ChartsDataProvider`: Holds the chart data for the parts placed in it (HTML legend, wrapper, surface).
 *
 * @see https://mui.com/x/react-charts/composition/
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-charts-data-provider',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsDataProvider {
  /** MUI `axesGap` prop. */
  readonly axesGap = input<ChartsDataProviderProps['axesGap']>();
  /** MUI `brushConfig` prop. */
  readonly brushConfig = input<ChartsDataProviderProps['brushConfig']>();
  /** MUI `colors` prop. */
  readonly colors = input<ChartsDataProviderProps['colors']>();
  /** MUI `dataset` prop. */
  readonly dataset = input<ChartsDataProviderProps['dataset']>();
  /** MUI `disableAxisListener` prop. */
  readonly disableAxisListener = input<ChartsDataProviderProps['disableAxisListener']>();
  /** MUI `disableHitArea` prop. */
  readonly disableHitArea = input<ChartsDataProviderProps['disableHitArea']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation =
    input<ChartsDataProviderProps['disableKeyboardNavigation']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<ChartsDataProviderProps['experimentalFeatures']> =
    input<ChartsDataProviderProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<ChartsDataProviderProps['focusItemOnClick']>();
  /** MUI `height` prop. */
  readonly height = input<ChartsDataProviderProps['height']>();
  /** MUI `hitAreaRadius` prop. */
  readonly hitAreaRadius = input<ChartsDataProviderProps['hitAreaRadius']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<ChartsDataProviderProps['initialHiddenItems']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<ChartsDataProviderProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<ChartsDataProviderProps['margin']> =
    input<ChartsDataProviderProps['margin']>();
  /** MUI `plugins` prop. */
  readonly plugins = input<ChartsDataProviderProps['plugins']>();
  /** MUI `radiusAxis` prop. */
  readonly radiusAxis = input<ChartsDataProviderProps['radiusAxis']>();
  /** MUI `rotationAxis` prop. */
  readonly rotationAxis = input<ChartsDataProviderProps['rotationAxis']>();
  /** MUI `series` prop. */
  readonly series = input<ChartsDataProviderProps['series']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<ChartsDataProviderProps['seriesConfig']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<ChartsDataProviderProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChartsDataProviderProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChartsDataProviderProps['slots']>();
  /** MUI `theme` prop. */
  readonly theme = input<ChartsDataProviderProps['theme']>();
  /** MUI `width` prop. */
  readonly width = input<ChartsDataProviderProps['width']>();
  /** MUI `xAxis` prop. */
  readonly xAxis = input<ChartsDataProviderProps['xAxis']>();
  /** MUI `yAxis` prop. */
  readonly yAxis = input<ChartsDataProviderProps['yAxis']>();
  /** MUI `zAxis` prop. */
  readonly zAxis = input<ChartsDataProviderProps['zAxis']>();
  /**
   * MUI `hiddenItems`: set it to control the state, or bind `[(hiddenItems)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly hiddenItems: InputSignal<ChartsDataProviderProps['hiddenItems']> =
    input<ChartsDataProviderProps['hiddenItems']>();
  /** MUI `onHiddenItemsChange`. */
  readonly hiddenItemsChange =
    output<Parameters<NonNullable<ChartsDataProviderProps['onHiddenItemsChange']>>[0]>();
  /**
   * MUI `highlightedItem`: set it to control the state, or bind `[(highlightedItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedItem: InputSignal<ChartsDataProviderProps['highlightedItem']> =
    input<ChartsDataProviderProps['highlightedItem']>();
  /** MUI `onHighlightChange`. */
  readonly highlightedItemChange =
    output<Parameters<NonNullable<ChartsDataProviderProps['onHighlightChange']>>[0]>();
  /**
   * MUI `highlightedAxis`: set it to control the state, or bind `[(highlightedAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly highlightedAxis: InputSignal<ChartsDataProviderProps['highlightedAxis']> =
    input<ChartsDataProviderProps['highlightedAxis']>();
  /** MUI `onHighlightedAxisChange`. */
  readonly highlightedAxisChange =
    output<Parameters<NonNullable<ChartsDataProviderProps['onHighlightedAxisChange']>>[0]>();
  /**
   * MUI `tooltipAxis`: set it to control the state, or bind `[(tooltipAxis)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipAxis: InputSignal<ChartsDataProviderProps['tooltipAxis']> =
    input<ChartsDataProviderProps['tooltipAxis']>();
  /** MUI `onTooltipAxisChange`. */
  readonly tooltipAxisChange =
    output<Parameters<NonNullable<ChartsDataProviderProps['onTooltipAxisChange']>>[0]>();
  /**
   * MUI `tooltipItem`: set it to control the state, or bind `[(tooltipItem)]`. Left unset, the chart keeps
   * its own state (MUI X treats any value, `null` included, as controlled).
   */
  readonly tooltipItem: InputSignal<ChartsDataProviderProps['tooltipItem']> =
    input<ChartsDataProviderProps['tooltipItem']>();
  /** MUI `onTooltipItemChange`. */
  readonly tooltipItemChange =
    output<Parameters<NonNullable<ChartsDataProviderProps['onTooltipItemChange']>>[0]>();
  /** MUI `onAxisClick`. */
  readonly axisClick = output<Parameters<NonNullable<ChartsDataProviderProps['onAxisClick']>>[1]>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<ChartsDataProviderProps['onItemClick']>>[1]>();

  readonly react = injectReactComponent(
    ChartsDataProvider as FunctionComponent<ChartsDataProviderProps>,
    {
      outputs: {
        highlightedItemChange: 'onHighlightChange',
        axisClick: { prop: 'onAxisClick', map: ɵsecondArgument },
        itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
      },
    },
  );
}
