import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ScatterItemIdentifier } from '@mui/x-charts';
import { userEvent } from 'vitest/browser';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiScatterChart } from './scatter-chart';

@Component({
  imports: [MuiScatterChart],
  template: `
    <mui-scatter-chart
      [series]="series"
      [width]="300"
      [height]="200"
      [hideLegend]="true"
      (itemClick)="clicked.push($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Scatter {
  readonly series = [
    {
      id: 'points',
      markerSize: 10,
      data: [
        { id: 1, x: 1, y: 1 },
        { id: 2, x: 5, y: 5 },
      ],
    },
  ];
  readonly clicked: ScatterItemIdentifier[] = [];
}

// Pointer hit-testing needs layout: jsdom has none.
describe('MuiScatterChart (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('emits (itemClick) for the clicked marker', async () => {
    const { host, el } = await renderHost(Scatter);
    const svg = el.querySelector('svg')!;
    const marker = () => el.querySelectorAll<SVGElement>('.MuiScatterChart-marker')[1]!;
    await vi.waitFor(() => expect(marker().getBoundingClientRect().width).toBeGreaterThan(0));
    const [box, origin] = [marker().getBoundingClientRect(), svg.getBoundingClientRect()];
    await userEvent.click(svg, {
      position: { x: box.x - origin.x + box.width / 2, y: box.y - origin.y + box.height / 2 },
    });
    await settle();
    expect(host.clicked).toEqual([
      expect.objectContaining({ type: 'scatter', seriesId: 'points', dataIndex: 1 }),
    ]);
  });
});
