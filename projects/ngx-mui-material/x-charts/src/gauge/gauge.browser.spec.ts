import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiGauge } from './gauge';

@Component({
  imports: [MuiGauge],
  template: `
    <div style="width: 160px; height: 100px">
      <mui-gauge [value]="50" [startAngle]="-90" [endAngle]="90" />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Sized {}

// Sizes need layout: jsdom has none.
describe('MuiGauge (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('fills its parent and draws the value arc over half of a half circle', async () => {
    const { el } = await renderHost(Sized);
    const svg = el.querySelector('svg')!;
    await vi.waitFor(() => {
      expect(svg.getBoundingClientRect().width).toBe(160);
      expect(svg.getBoundingClientRect().height).toBe(100);
    });
    const reference = el.querySelector('.MuiGauge-referenceArc')!.getBoundingClientRect();
    await vi.waitFor(() => {
      const value = el.querySelector('.MuiGauge-valueArc')!.getBoundingClientRect();
      expect(value.width).toBeCloseTo(reference.width / 2, 0);
    });
  });
});
