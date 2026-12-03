import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ChartsWrapper, type ChartsWrapperProps } from '@mui/x-charts/ChartsWrapper';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ChartsWrapper`: Lays out the HTML around a chart, such as the legend.
 *
 * @see https://mui.com/x/react-charts/composition/
 */
@Component({
  selector: 'mui-charts-wrapper',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsWrapper {
  /** MUI `extendVertically` prop. */
  readonly extendVertically = input<ChartsWrapperProps['extendVertically']>();
  /** MUI `hideLegend` prop. */
  readonly hideLegend = input<ChartsWrapperProps['hideLegend']>();
  /** MUI `legendDirection` prop. */
  readonly legendDirection = input<ChartsWrapperProps['legendDirection']>();
  /** MUI `legendPosition` prop. */
  readonly legendPosition = input<ChartsWrapperProps['legendPosition']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsWrapperProps['sx']>();

  readonly react = injectReactComponent(ChartsWrapper);
}
