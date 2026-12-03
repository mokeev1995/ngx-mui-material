import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GaugeValueText, type GaugeValueTextProps } from '@mui/x-charts/Gauge';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  GAUGE_CHILD,
  GAUGE_CONTAINER_COLLECTOR,
  ɵrequireGaugeContainer,
} from '../gauge-container/gauge-container';

/**
 * MUI `GaugeValueText`: the text in the middle of the gauge. Place it in `mui-gauge-container`,
 * which draws it inside its SVG.
 *
 * @see https://mui.com/x/react-charts/gauge/
 *
 * @example
 * ```html
 * <mui-gauge-container [value]="60" [valueMax]="80">
 *   <mui-gauge-value-arc />
 *   <mui-gauge-value-text [text]="format" />
 * </mui-gauge-container>
 * ```
 *
 * @muiExclude ownerState — internal (`@ignore` in MUI)
 * @muiExclude needsComputation — internal text measurement of MUI
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-gauge-value-text',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: GAUGE_CHILD, useExisting: MuiGaugeValueText }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGaugeValueText {
  /** Class of the SVG text. */
  readonly className = input<string>();
  /** MUI `lineHeight` prop: the height of a text line, in `em`. */
  readonly lineHeight = input<GaugeValueTextProps['lineHeight']>();
  /** MUI `text` prop: a string, or a function of `{ value, valueMin, valueMax }`. */
  readonly text = input<GaugeValueTextProps['text']>();

  // Before `child`: outside the container, a clear error instead of React's.
  private readonly inContainer = ɵrequireGaugeContainer('mui-gauge-value-text');

  readonly child = ɵcollectableChild(GAUGE_CONTAINER_COLLECTOR, GaugeValueText);
}
