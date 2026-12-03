import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { BarItemIdentifier, ChartsAxisData, HighlightItemIdentifier } from '@mui/x-charts';
import { userEvent } from 'vitest/browser';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiBarChart } from './bar-chart';

@Component({
  imports: [MuiBarChart],
  template: `
    <div style="width: 480px">
      <mui-bar-chart
        [series]="series"
        [xAxis]="xAxis"
        [height]="240"
        [(highlightedItem)]="highlighted"
        (itemClick)="items.push($event)"
        (axisClick)="axes.push($event)"
      />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Sized {
  readonly series = [
    { id: 'sales', data: [3, 5, 2], highlightScope: { highlight: 'item' as const } },
  ];
  readonly xAxis = [{ scaleType: 'band' as const, data: ['A', 'B', 'C'] }];
  readonly highlighted = signal<HighlightItemIdentifier<'bar'> | null>(null);
  readonly items: BarItemIdentifier[] = [];
  readonly axes: (ChartsAxisData | null)[] = [];
}

const bar = (el: HTMLElement, index: number) =>
  el.querySelectorAll<SVGRectElement>('.MuiBarChart-element')[index]!;

// Sizes and pointer hit-testing need layout: jsdom has none.
describe('MuiBarChart (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('takes the width of its parent and the height of [height]', async () => {
    const { el } = await renderHost(Sized);
    await vi.waitFor(() => {
      const svg = el.querySelector('svg')!.getBoundingClientRect();
      expect(svg.width).toBe(480);
      expect(svg.height).toBe(240);
    });
    expect(bar(el, 1).getBoundingClientRect().height).toBeGreaterThan(
      bar(el, 0).getBoundingClientRect().height,
    );
  });

  it('emits (itemClick) and (axisClick) for the clicked bar', async () => {
    const { host, el } = await renderHost(Sized);
    await vi.waitFor(() => expect(bar(el, 1).getBoundingClientRect().height).toBeGreaterThan(0));
    await userEvent.click(bar(el, 1));
    await settle();
    expect(host.items).toEqual([
      expect.objectContaining({ type: 'bar', seriesId: 'sales', dataIndex: 1 }),
    ]);
    expect(host.axes).toEqual([expect.objectContaining({ dataIndex: 1, axisValue: 'B' })]);
  });

  it('updates [(highlightedItem)] on hover', async () => {
    const { host, el } = await renderHost(Sized);
    await vi.waitFor(() => expect(bar(el, 2).getBoundingClientRect().height).toBeGreaterThan(0));
    // The bars animate, so Playwright never sees them "stable": hover the SVG at the bar's center.
    const svg = el.querySelector('svg')!;
    const [box, origin] = [bar(el, 2).getBoundingClientRect(), svg.getBoundingClientRect()];
    await userEvent.hover(svg, {
      position: { x: box.x - origin.x + box.width / 2, y: box.y - origin.y + box.height / 2 },
    });
    await vi.waitFor(() =>
      expect(host.highlighted()).toEqual(
        expect.objectContaining({ seriesId: 'sales', dataIndex: 2 }),
      ),
    );
  });
});
