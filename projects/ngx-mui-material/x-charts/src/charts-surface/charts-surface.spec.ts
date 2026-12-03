import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiBarPlot } from '../bar-plot/bar-plot';
import { MuiChartsDataProvider } from '../charts-data-provider/charts-data-provider';
import { MuiChartsTooltip } from '../charts-tooltip/charts-tooltip';
import { MuiChartsSurface } from './charts-surface';

@Component({
  imports: [MuiChartsDataProvider, MuiChartsSurface, MuiBarPlot, MuiChartsTooltip],
  template: `
    <mui-charts-data-provider [series]="series" [xAxis]="xAxis" [width]="300" [height]="200">
      <mui-charts-surface className="surface" title="Sales" desc="Bars of sales">
        <mui-bar-plot />
        <mui-charts-tooltip />
      </mui-charts-surface>
    </mui-charts-data-provider>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Surfaced {
  readonly series = [{ type: 'bar' as const, data: [1, 2, 3] }];
  readonly xAxis = [{ scaleType: 'band' as const, data: ['A', 'B', 'C'] }];
}

describe('MuiChartsSurface', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('draws the plots placed in it inside one SVG', async () => {
    const { el } = await renderHost(Surfaced);
    await settle();
    expect(el.querySelectorAll('svg')).toHaveLength(1);
    expect(el.querySelectorAll('svg .MuiBarChart-element')).toHaveLength(3);
  });

  it('passes className, title and desc to React', async () => {
    const { el } = await renderHost(Surfaced);
    await settle();
    const surface = el.querySelector('.surface')!;
    // MUI turns `title` into the accessible name and `desc` into the description of the surface.
    expect(surface.getAttribute('aria-label')).toBe('Sales');
    const description = surface.getAttribute('aria-describedby')!;
    expect(el.ownerDocument.getElementById(description)?.textContent).toBe('Bars of sales');
  });
});
