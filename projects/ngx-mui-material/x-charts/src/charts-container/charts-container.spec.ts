import { ChangeDetectionStrategy, Component, signal, type Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { settle } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost, renderWrapper } from '../../../test/render';
import { MuiAreaPlot } from '../area-plot/area-plot';
import { MuiBarPlot } from '../bar-plot/bar-plot';
import { MuiChartsAxisHighlight } from '../charts-axis-highlight/charts-axis-highlight';
import { MuiChartsClipPath } from '../charts-clip-path/charts-clip-path';
import { MuiChartsGrid } from '../charts-grid/charts-grid';
import { MuiChartsReferenceLine } from '../charts-reference-line/charts-reference-line';
import { MuiChartsTooltip } from '../charts-tooltip/charts-tooltip';
import { MuiChartsXAxis } from '../charts-x-axis/charts-x-axis';
import { MuiChartsYAxis } from '../charts-y-axis/charts-y-axis';
import { MuiLinePlot } from '../line-plot/line-plot';
import { MuiMarkPlot } from '../mark-plot/mark-plot';
import { MuiPiePlot } from '../pie-plot/pie-plot';
import { MuiScatterPlot } from '../scatter-plot/scatter-plot';
import { MuiChartsContainer } from './charts-container';

const xAxis = [{ id: 'x', scaleType: 'band' as const, data: ['A', 'B', 'C'] }];
const yAxis = [{ id: 'y' }];

describeWrapperContract({
  wrapper: MuiChartsContainer,
  root: '.MuiChartsSurface-root',
  domTarget: '.MuiChartsSvgLayer-root',
  required: { series: [{ type: 'bar', data: [1, 2, 3] }], xAxis, width: 300, height: 200 },
  inputs: {
    series: [[{ type: 'bar', data: [1, 2, 3] }], [{ type: 'bar', data: [3, 2, 1] }]],
    margin: [8, 16],
  },
});

const SVG = 'http://www.w3.org/2000/svg';

@Component({
  imports: [
    MuiChartsContainer,
    MuiBarPlot,
    MuiChartsXAxis,
    MuiChartsYAxis,
    MuiChartsGrid,
    MuiChartsReferenceLine,
    MuiChartsAxisHighlight,
    MuiChartsClipPath,
    MuiChartsTooltip,
  ],
  template: `
    <mui-charts-container
      [series]="series"
      [xAxis]="xAxis"
      [yAxis]="yAxis"
      [width]="300"
      [height]="200"
    >
      <mui-charts-grid [horizontal]="true" />
      <mui-bar-plot />
      @if (showAxis()) {
        <mui-charts-x-axis axisId="x" />
      }
      <mui-charts-y-axis axisId="y" />
      <mui-charts-reference-line [y]="2" [label]="label()" axisId="y" />
      <mui-charts-axis-highlight x="band" />
      <mui-charts-clip-path id="clip" />
      <mui-charts-tooltip />
    </mui-charts-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Composed {
  readonly series = [{ type: 'bar' as const, data: [1, 2, 3] }];
  readonly xAxis = xAxis;
  readonly yAxis = yAxis;
  readonly showAxis = signal(true);
  readonly label = signal('limit');
}

@Component({
  imports: [MuiChartsContainer, MuiLinePlot, MuiAreaPlot, MuiMarkPlot],
  template: `
    <mui-charts-container [series]="series" [xAxis]="xAxis" [width]="300" [height]="200">
      <mui-area-plot />
      <mui-line-plot />
      <mui-mark-plot />
    </mui-charts-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Lines {
  readonly series = [{ type: 'line' as const, data: [1, 3, 2], area: true, showMark: true }];
  readonly xAxis = [{ scaleType: 'point' as const, data: [1, 2, 3] }];
}

@Component({
  imports: [MuiChartsContainer, MuiScatterPlot],
  template: `
    <mui-charts-container
      [series]="series"
      [xAxis]="xAxis"
      [yAxis]="yAxis"
      [width]="300"
      [height]="200"
    >
      <mui-scatter-plot />
    </mui-charts-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Scatter {
  readonly series = [
    {
      type: 'scatter' as const,
      data: [
        { id: 1, x: 1, y: 2 },
        { id: 2, x: 2, y: 1 },
      ],
    },
  ];
  readonly xAxis = [{ min: 0, max: 3 }];
  readonly yAxis = [{ min: 0, max: 3 }];
}

@Component({
  imports: [MuiChartsContainer, MuiPiePlot],
  template: `
    <mui-charts-container [series]="series" [width]="200" [height]="200">
      <mui-pie-plot />
    </mui-charts-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Pie {
  readonly series = [
    {
      type: 'pie' as const,
      data: [
        { id: 'a', value: 1 },
        { id: 'b', value: 2 },
      ],
    },
  ];
}

const inSvg = (el: HTMLElement, selector: string) => {
  const found = el.querySelector('svg')?.querySelector(selector);
  expect(found).not.toBeNull();
  return found!;
};

describe('MuiChartsContainer', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('draws the bar, axes, grid, reference line and clip path inside its SVG', async () => {
    const { el } = await renderHost(Composed);
    await settle();
    expect(el.querySelectorAll('.MuiBarChart-element')).toHaveLength(3);
    expect(inSvg(el, '.MuiBarChart-element').namespaceURI).toBe(SVG);
    expect(inSvg(el, '.MuiChartsAxis-directionX').namespaceURI).toBe(SVG);
    inSvg(el, '.MuiChartsAxis-directionY');
    inSvg(el, '.MuiChartsGrid-root');
    expect(inSvg(el, '.MuiChartsReferenceLine-root').textContent).toBe('limit');
    expect(inSvg(el, 'clipPath#clip').namespaceURI).toBe(SVG);
  });

  it('draws lines, areas and marks', async () => {
    const { el } = await renderHost(Lines);
    await settle();
    inSvg(el, '.MuiLineChart-line');
    inSvg(el, '.MuiLineChart-area');
    expect(el.querySelectorAll('.MuiLineChart-mark')).toHaveLength(3);
  });

  it('draws scatter points', async () => {
    const { el } = await renderHost(Scatter);
    await settle();
    expect(el.querySelectorAll('svg circle').length).toBeGreaterThanOrEqual(2);
  });

  it('draws pie arcs', async () => {
    const { el } = await renderHost(Pie);
    await settle();
    expect(el.querySelectorAll('.MuiPieChart-arc')).toHaveLength(2);
  });

  it('adds, removes and updates parts in place', async () => {
    const { host, el, fixture } = await renderHost(Composed);
    await settle();
    const bar = el.querySelector('.MuiBarChart-element');

    host.showAxis.set(false);
    host.label.set('max');
    fixture.detectChanges();
    await settle();

    expect(el.querySelector('.MuiChartsAxis-directionX')).toBeNull();
    expect(el.querySelector('.MuiBarChart-element')).toBe(bar);
    expect(el.querySelector('.MuiChartsReferenceLine-root')?.textContent).toBe('max');
  });

  it('explains that a plot, axis or grid needs a container or a surface', async () => {
    const parts: Type<unknown>[] = [
      MuiBarPlot,
      MuiLinePlot,
      MuiAreaPlot,
      MuiMarkPlot,
      MuiScatterPlot,
      MuiPiePlot,
      MuiChartsXAxis,
      MuiChartsYAxis,
      MuiChartsGrid,
      MuiChartsReferenceLine,
      MuiChartsAxisHighlight,
      MuiChartsClipPath,
    ];
    for (const part of parts) {
      await expect(renderWrapper(part)).rejects.toThrow(
        /inside <mui-charts-container> or <mui-charts-surface>/,
      );
      TestBed.resetTestingModule();
    }
  });
});
