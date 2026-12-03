import type { FunctionComponent } from 'react';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
  type InputSignal,
} from '@angular/core';
import {
  ChartsRadialDataProvider,
  type ChartsRadialDataProviderProps,
} from '@mui/x-charts/ChartsRadialDataProvider';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ChartsRadialDataProvider`: Holds the data of radial axes for the surface placed in it.
 *
 * @see https://mui.com/x/react-charts/radial-axes/
 *
 * @muiExclude apiRef — ref: use the bridge ref or a dedicated helper
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-charts-radial-data-provider',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsRadialDataProvider {
  /** MUI `colors` prop. */
  readonly colors = input<ChartsRadialDataProviderProps['colors']>();
  /** MUI `dataset` prop. */
  readonly dataset = input<ChartsRadialDataProviderProps['dataset']>();
  /** MUI `disableAxisListener` prop. */
  readonly disableAxisListener = input<ChartsRadialDataProviderProps['disableAxisListener']>();
  /** MUI `disableKeyboardNavigation` prop. */
  readonly disableKeyboardNavigation =
    input<ChartsRadialDataProviderProps['disableKeyboardNavigation']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures: InputSignal<
    ChartsRadialDataProviderProps['experimentalFeatures']
  > = input<ChartsRadialDataProviderProps['experimentalFeatures']>();
  /** MUI `focusItemOnClick` prop. */
  readonly focusItemOnClick = input<ChartsRadialDataProviderProps['focusItemOnClick']>();
  /** MUI `height` prop. */
  readonly height = input<ChartsRadialDataProviderProps['height']>();
  /** MUI `initialHiddenItems` prop. */
  readonly initialHiddenItems = input<ChartsRadialDataProviderProps['initialHiddenItems']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<ChartsRadialDataProviderProps['localeText']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<ChartsRadialDataProviderProps['margin']> =
    input<ChartsRadialDataProviderProps['margin']>();
  /** MUI `plugins` prop. */
  readonly plugins = input<ChartsRadialDataProviderProps['plugins']>();
  /** MUI `radiusAxis` prop. */
  readonly radiusAxis = input<ChartsRadialDataProviderProps['radiusAxis']>();
  /** MUI `rotationAxis` prop. */
  readonly rotationAxis = input<ChartsRadialDataProviderProps['rotationAxis']>();
  /** MUI `series` prop. */
  readonly series = input<ChartsRadialDataProviderProps['series']>();
  /** MUI `seriesConfig` prop. */
  readonly seriesConfig = input<ChartsRadialDataProviderProps['seriesConfig']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<ChartsRadialDataProviderProps['skipAnimation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChartsRadialDataProviderProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChartsRadialDataProviderProps['slots']>();
  /** MUI `theme` prop. */
  readonly theme = input<ChartsRadialDataProviderProps['theme']>();
  /** MUI `width` prop. */
  readonly width = input<ChartsRadialDataProviderProps['width']>();
  /** MUI `hiddenItems`, two-way: `[(hiddenItems)]`. */
  readonly hiddenItems = model<ChartsRadialDataProviderProps['hiddenItems']>();
  /** MUI `highlightedItem`, two-way: `[(highlightedItem)]`. */
  readonly highlightedItem = model<ChartsRadialDataProviderProps['highlightedItem']>();
  /** MUI `tooltipItem`, two-way: `[(tooltipItem)]`. */
  readonly tooltipItem = model<ChartsRadialDataProviderProps['tooltipItem']>();
  /** MUI `onAxisClick`. */
  readonly axisClick =
    output<Parameters<NonNullable<ChartsRadialDataProviderProps['onAxisClick']>>[1]>();

  readonly react = injectReactComponent(
    ChartsRadialDataProvider as FunctionComponent<ChartsRadialDataProviderProps>,
    {
      outputs: {
        highlightedItemChange: 'onHighlightChange',
        axisClick: { prop: 'onAxisClick', map: ɵsecondArgument },
      },
    },
  );
}
