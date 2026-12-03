import { InjectionToken, inject } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

/**
 * Parts of a chart's SVG (plots, axes, grid …) register with this collector. `mui-charts-surface`
 * and `mui-charts-container` provide it and draw the parts inside their SVG (ADR 0004, 0009).
 */
export const CHARTS_SURFACE_COLLECTOR = ɵcreateCollector('charts-surface');

/** What a part of the surface provides, so the surface draws them in template order. */
export const CHARTS_SURFACE_CHILD = new InjectionToken<{ readonly child: ɵCollectedChild }>(
  'MUI charts surface child',
);

/**
 * Checks that the current part sits in `mui-charts-container` or `mui-charts-surface`. Plots, axes
 * and the grid are SVG elements that need the chart's context, so outside the surface this throws
 * a clear error instead of React's. Call it in a field initializer before the part's
 * `ɵcollectableChild`.
 *
 * @internal
 */
export function ɵrequireChartsSurface(selector: string): true {
  if (!inject(CHARTS_SURFACE_COLLECTOR, { optional: true, skipSelf: true })) {
    throw new Error(
      `<${selector}> must be placed inside <mui-charts-container> or <mui-charts-surface>.`,
    );
  }
  return true;
}
