import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { BarItemIdentifier, HighlightItemIdentifier } from '@mui/x-charts';
import { describeWrapperContract } from '../../../test/contract';
import { settle } from '../../../test/act';
import { renderHost, renderWrapper } from '../../../test/render';
import { MuiBarChart } from './bar-chart';

const series = [{ id: 'sales', data: [3, 5, 2] }];
const xAxis = [{ scaleType: 'band' as const, data: ['A', 'B', 'C'] }];

describeWrapperContract({
  wrapper: MuiBarChart,
  root: '.MuiChartsSurface-root',
  // MUI puts `id` and `aria-*` on the SVG layer; the accessible name of the chart is `title`.
  domTarget: '.MuiChartsSvgLayer-root',
  required: { series, xAxis, width: 300, height: 200 },
  inputs: {
    series: [series, [{ id: 'sales', data: [1, 1, 1] }]],
    grid: [{ horizontal: true }, { vertical: true }],
    borderRadius: [4, 8],
    hideLegend: [true, false],
  },
});

@Component({
  imports: [MuiBarChart],
  template: `
    <mui-bar-chart
      [series]="series"
      [xAxis]="xAxis"
      [width]="300"
      [height]="200"
      [(highlightedItem)]="highlighted"
      (itemClick)="clicked.push($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class BarChartHost {
  readonly series = [
    { id: 'sales', data: [3, 5, 2], highlightScope: { highlight: 'item' as const } },
  ];
  readonly xAxis = xAxis;
  readonly highlighted = signal<HighlightItemIdentifier<'bar'> | null>(null);
  readonly clicked: BarItemIdentifier[] = [];
}

const bars = (el: HTMLElement) => el.querySelectorAll<SVGElement>('.MuiBarChart-element');

describe('MuiBarChart', () => {
  it('draws one bar per value in an SVG', async () => {
    const { el } = await renderHost(BarChartHost);
    await settle();
    expect(el.querySelector('svg')?.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(bars(el)).toHaveLength(3);
  });

  it('highlights the bar of [highlightedItem]', async () => {
    const { host, el, fixture } = await renderHost(BarChartHost);
    await settle();
    host.highlighted.set({ seriesId: 'sales', dataIndex: 2 });
    fixture.detectChanges();
    await settle();
    expect(bars(el)[2]!.getAttribute('data-highlighted')).toBe('true');
    expect(bars(el)[0]!.hasAttribute('data-highlighted')).toBe(false);
  });

  // MUI X treats any defined `tooltipItem`, `tooltipAxis` … as controlled: an unbound chart must
  // report the changes without receiving them back.
  it('reports state changes without making an unbound chart controlled', async () => {
    const { instance } = await renderWrapper(MuiBarChart, {
      inputs: { series, xAxis, width: 300, height: 200 },
    });
    const props = () =>
      instance.react.props() as Record<string, ((value: unknown) => void) | undefined>;
    const emitted: unknown[] = [];
    instance.tooltipItemChange.subscribe((value: unknown) => emitted.push(value));
    instance.highlightedItemChange.subscribe((value: unknown) => emitted.push(value));
    const item = { type: 'bar', seriesId: 'sales', dataIndex: 1 };

    props()['onTooltipItemChange']?.(item);
    props()['onHighlightChange']?.(null);
    await settle();

    expect(emitted).toEqual([item, null]);
    for (const name of [
      'tooltipItem',
      'tooltipAxis',
      'highlightedItem',
      'highlightedAxis',
      'hiddenItems',
    ]) {
      expect(props()[name]).toBeUndefined();
    }
  });
});
