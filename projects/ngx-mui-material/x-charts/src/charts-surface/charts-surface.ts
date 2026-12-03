import { ChangeDetectionStrategy, Component, input, contentChildren } from '@angular/core';
import { ChartsSurface, type ChartsSurfaceProps } from '@mui/x-charts/ChartsSurface';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import {
  CHARTS_SURFACE_CHILD,
  CHARTS_SURFACE_COLLECTOR,
} from '../internal/charts-surface-children';

/**
 * MUI `ChartsSurface`: The SVG of a composed chart; it draws the plots and axes placed in it, in template order.
 *
 * @see https://mui.com/x/react-charts/composition/
 *
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-charts-surface',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(CHARTS_SURFACE_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsSurface {
  /** MUI `className` prop. */
  readonly className = input<ChartsSurfaceProps['className']>();
  /** MUI `desc` prop. */
  readonly desc = input<ChartsSurfaceProps['desc']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsSurfaceProps['sx']>();

  private readonly collector = ɵinjectCollector(CHARTS_SURFACE_COLLECTOR);

  private readonly parts = contentChildren(CHARTS_SURFACE_CHILD, { descendants: true });

  readonly react = injectReactComponent(ChartsSurface, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.parts().map((part) => part.child),
      ),
    }),
  });
}
