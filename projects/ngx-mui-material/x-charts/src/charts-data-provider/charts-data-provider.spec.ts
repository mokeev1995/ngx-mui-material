import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiBarPlot } from '../bar-plot/bar-plot';
import { MuiChartsTooltip } from '../charts-tooltip/charts-tooltip';
import { MuiChartsLegend } from '../charts-legend/charts-legend';
import { MuiChartsSurface } from '../charts-surface/charts-surface';
import { MuiChartsWrapper } from '../charts-wrapper/charts-wrapper';
import { MuiChartsXAxis } from '../charts-x-axis/charts-x-axis';
import { MuiChartsDataProvider } from './charts-data-provider';

@Component({
  imports: [
    MuiChartsDataProvider,
    MuiChartsWrapper,
    MuiChartsLegend,
    MuiChartsSurface,
    MuiBarPlot,
    MuiChartsXAxis,
  ],
  template: `
    <mui-charts-data-provider [series]="series()" [xAxis]="xAxis" [width]="300" [height]="200">
      <mui-charts-wrapper [legendPosition]="{ vertical: 'top', horizontal: 'start' }">
        <mui-charts-legend />
        <mui-charts-surface>
          <mui-bar-plot />
          <mui-charts-x-axis axisId="x" />
        </mui-charts-surface>
      </mui-charts-wrapper>
    </mui-charts-data-provider>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Provided {
  readonly series = signal([{ type: 'bar' as const, label: 'Sales', data: [1, 2, 3] }]);
  readonly xAxis = [{ id: 'x', scaleType: 'band' as const, data: ['A', 'B', 'C'] }];
}

describe('MuiChartsDataProvider', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('gives the data to a surface, its plots and an HTML legend next to it', async () => {
    const { el } = await renderHost(Provided);
    await settle();
    expect(el.querySelectorAll('svg .MuiBarChart-element')).toHaveLength(3);
    expect(el.querySelector('svg .MuiChartsAxis-directionX')).not.toBeNull();
    const legend = el.querySelector('.MuiChartsLegend-root')!;
    expect(legend.textContent).toContain('Sales');
    expect(legend.closest('svg')).toBeNull();
  });

  it('follows its inputs', async () => {
    const { host, el, fixture } = await renderHost(Provided);
    await settle();
    host.series.set([{ type: 'bar', label: 'Costs', data: [1, 2, 3] }]);
    fixture.detectChanges();
    await settle();
    expect(el.querySelector('.MuiChartsLegend-root')?.textContent).toContain('Costs');
  });

  it('lets a tooltip sit in the provider without a surface around it', async () => {
    @Component({
      imports: [MuiChartsDataProvider, MuiChartsTooltip],
      template: `<mui-charts-data-provider
        [series]="series"
        [xAxis]="xAxis"
        [width]="300"
        [height]="200"
        ><mui-charts-tooltip
      /></mui-charts-data-provider>`,
      changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class TooltipOnly {
      readonly series = [{ type: 'bar' as const, data: [1, 2, 3] }];
      readonly xAxis = [{ scaleType: 'band' as const, data: ['A', 'B', 'C'] }];
    }
    await expect(renderHost(TooltipOnly)).resolves.toBeDefined();
  });
});
