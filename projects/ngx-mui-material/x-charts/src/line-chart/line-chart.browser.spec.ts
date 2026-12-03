import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ChartsAxisData } from '@mui/x-charts';
import { userEvent } from 'vitest/browser';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiLineChart } from './line-chart';

@Component({
  imports: [MuiLineChart],
  template: `
    <div style="width: 400px">
      <mui-line-chart
        [series]="series"
        [xAxis]="xAxis"
        [height]="200"
        [margin]="0"
        [hideLegend]="true"
        (axisClick)="clicked.push($event)"
      />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Line {
  readonly series = [{ id: 'visits', data: [2, 5, 3] }];
  readonly xAxis = [{ data: [10, 20, 30], position: 'none' as const }];
  readonly clicked: (ChartsAxisData | null)[] = [];
}

// Sizes and pointer positions need layout: jsdom has none.
describe('MuiLineChart (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('fills the width of its parent and emits (axisClick) for the closest x value', async () => {
    const { host, el } = await renderHost(Line);
    const svg = el.querySelector('svg')!;
    await vi.waitFor(() => expect(svg.getBoundingClientRect().width).toBe(400));
    await userEvent.click(svg, { position: { x: 390, y: 100 } });
    await settle();
    expect(host.clicked).toEqual([expect.objectContaining({ dataIndex: 2, axisValue: 30 })]);
  });
});
