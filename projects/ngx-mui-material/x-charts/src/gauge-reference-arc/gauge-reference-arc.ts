import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GaugeReferenceArc } from '@mui/x-charts/Gauge';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import {
  GAUGE_CHILD,
  GAUGE_CONTAINER_COLLECTOR,
  ɵrequireGaugeContainer,
} from '../gauge-container/gauge-container';

/**
 * MUI `GaugeReferenceArc`: the arc of the whole range. Place it in `mui-gauge-container`, which draws it inside its SVG.
 *
 * @see https://mui.com/x/react-charts/gauge/
 *
 * @example
 * ```html
 * <mui-gauge-container [value]="60">
 *   <mui-gauge-reference-arc />
 *   <mui-gauge-value-arc />
 *   <mui-gauge-value-text />
 * </mui-gauge-container>
 * ```
 */
@Component({
  selector: 'mui-gauge-reference-arc',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: GAUGE_CHILD, useExisting: MuiGaugeReferenceArc }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGaugeReferenceArc {
  /** Class of the SVG element. */
  readonly className = input<string>();

  // Before `child`: outside the container, a clear error instead of React's.
  private readonly inContainer = ɵrequireGaugeContainer('mui-gauge-reference-arc');

  readonly child = ɵcollectableChild(GAUGE_CONTAINER_COLLECTOR, GaugeReferenceArc);
}
