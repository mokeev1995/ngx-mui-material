import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { HighlightItemIdentifier, PieItemIdentifier } from '@mui/x-charts';
import { userEvent } from 'vitest/browser';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiPieChart } from './pie-chart';

@Component({
  imports: [MuiPieChart],
  template: `
    <mui-pie-chart
      [series]="series"
      [width]="200"
      [height]="200"
      [hideLegend]="true"
      [(highlightedItem)]="highlighted"
      (itemClick)="clicked.push($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Pie {
  readonly series = [
    {
      id: 'share',
      highlightScope: { highlight: 'item' as const },
      data: [
        { id: 'a', value: 50, label: 'A' },
        { id: 'b', value: 50, label: 'B' },
      ],
    },
  ];
  readonly highlighted = signal<HighlightItemIdentifier<'pie'> | null>(null);
  readonly clicked: PieItemIdentifier[] = [];
}

// Pointer hit-testing needs layout: jsdom has none.
describe('MuiPieChart (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('emits (itemClick) and updates [(highlightedItem)] for the arc under the pointer', async () => {
    const { host, el } = await renderHost(Pie);
    const svg = el.querySelector('svg')!;
    await vi.waitFor(() => expect(svg.getBoundingClientRect().width).toBe(200));
    // The first half (A) starts at 12 o'clock and goes clockwise: aim at its right side.
    await userEvent.hover(svg, { position: { x: 160, y: 100 } });
    await vi.waitFor(() =>
      expect(host.highlighted()).toEqual(expect.objectContaining({ dataIndex: 0 })),
    );
    await userEvent.click(svg, { position: { x: 160, y: 100 } });
    await settle();
    expect(host.clicked).toEqual([
      expect.objectContaining({ type: 'pie', seriesId: 'share', dataIndex: 0 }),
    ]);
  });
});
