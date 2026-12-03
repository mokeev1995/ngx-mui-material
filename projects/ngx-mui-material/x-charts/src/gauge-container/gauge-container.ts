import {
  ChangeDetectionStrategy,
  Component,
  InjectionToken,
  contentChildren,
  inject,
  input,
  type InputSignal,
} from '@angular/core';
import { GaugeContainer, type GaugeContainerProps } from '@mui/x-charts/Gauge';
import {
  MUI_DOM_ATTRIBUTES,
  ɵcreateCollector,
  type ɵCollectedChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/** Children of `mui-gauge-container` register with this collector (ADR 0004). */
export const GAUGE_CONTAINER_COLLECTOR = ɵcreateCollector('gauge-container');

/** What a part of `mui-gauge-container` provides, so the container draws them in template order. */
export const GAUGE_CHILD = new InjectionToken<{ readonly child: ɵCollectedChild }>(
  'MUI gauge child',
);

/**
 * Checks that the current part sits in `mui-gauge-container`. A part needs the gauge's context, so
 * outside the container it throws a clear error instead of React's. Call it in a field initializer
 * before the part's `ɵcollectableChild`.
 *
 * @internal
 */
export function ɵrequireGaugeContainer(selector: string): true {
  if (!inject(GAUGE_CONTAINER_COLLECTOR, { optional: true, skipSelf: true })) {
    throw new Error(`<${selector}> must be placed inside <mui-gauge-container>.`);
  }
  return true;
}

/**
 * MUI `GaugeContainer`: an empty gauge that draws the parts placed in it, in template order:
 * `mui-gauge-reference-arc`, `mui-gauge-value-arc`, `mui-gauge-value-text`. The parts are SVG
 * elements, so the container collects them and renders them inside its SVG (ADR 0004, 0009).
 *
 * @see https://mui.com/x/react-charts/gauge/
 *
 * @example
 * ```html
 * <mui-gauge-container [value]="60" [startAngle]="-110" [endAngle]="110">
 *   <mui-gauge-reference-arc />
 *   <mui-gauge-value-arc />
 * </mui-gauge-container>
 * ```
 *
 * @muiExclude children — the collected parts (mui-gauge-*)
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-gauge-container',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(GAUGE_CONTAINER_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGaugeContainer {
  /** MUI `className` prop. */
  readonly className = input<GaugeContainerProps['className']>();
  /** MUI `cornerRadius` prop. */
  readonly cornerRadius = input<GaugeContainerProps['cornerRadius']>();
  /** MUI `cx` prop. */
  readonly cx = input<GaugeContainerProps['cx']>();
  /** MUI `cy` prop. */
  readonly cy = input<GaugeContainerProps['cy']>();
  /** MUI `desc` prop. */
  readonly desc = input<GaugeContainerProps['desc']>();
  /** MUI `endAngle` prop. */
  readonly endAngle = input<GaugeContainerProps['endAngle']>();
  /** MUI `height` prop. */
  readonly height = input<GaugeContainerProps['height']>();
  /** MUI `innerRadius` prop. */
  readonly innerRadius = input<GaugeContainerProps['innerRadius']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<GaugeContainerProps['margin']> =
    input<GaugeContainerProps['margin']>();
  /** MUI `outerRadius` prop. */
  readonly outerRadius = input<GaugeContainerProps['outerRadius']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<GaugeContainerProps['skipAnimation']>();
  /** MUI `startAngle` prop. */
  readonly startAngle = input<GaugeContainerProps['startAngle']>();
  /** MUI `sx` prop. */
  readonly sx = input<GaugeContainerProps['sx']>();
  /** MUI `value` prop. */
  readonly value = input<GaugeContainerProps['value']>();
  /** MUI `valueMax` prop. */
  readonly valueMax = input<GaugeContainerProps['valueMax']>();
  /** MUI `valueMin` prop. */
  readonly valueMin = input<GaugeContainerProps['valueMin']>();
  /** MUI `width` prop. */
  readonly width = input<GaugeContainerProps['width']>();

  private readonly collector = ɵinjectCollector(GAUGE_CONTAINER_COLLECTOR);

  private readonly parts = contentChildren(GAUGE_CHILD, { descendants: true });

  readonly react = injectReactComponent(GaugeContainer, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.parts().map((part) => part.child),
      ),
    }),
  });
}
