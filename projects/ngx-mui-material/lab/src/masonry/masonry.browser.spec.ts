import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiMasonryItem } from '../masonry-item/masonry-item';
import { MuiMasonry } from './masonry';

@Component({
  imports: [MuiMasonry, MuiMasonryItem],
  template: `<div style="width: 300px">
    <mui-masonry [columns]="3" [spacing]="0" [sequential]="true">
      <mui-masonry-item id="a" [sx]="{ height: 40 }">A</mui-masonry-item>
      <mui-masonry-item id="b" [sx]="{ height: 80 }">B</mui-masonry-item>
      <mui-masonry-item id="c" [sx]="{ height: 40 }">C</mui-masonry-item>
      <mui-masonry-item id="d" [sx]="{ height: 40 }">D</mui-masonry-item>
    </mui-masonry>
  </div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

// Masonry measures its children and sets their CSS order: this needs real layout.
describe('MuiMasonry (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('lays the projected items out in columns', async () => {
    const { el } = await renderHost(Host);
    const tops = () =>
      ['#a', '#b', '#c', '#d'].map((id) => el.querySelector(id)?.getBoundingClientRect().top);
    // Sequential order over 3 columns: D starts under A in the first column.
    await vi.waitFor(() => {
      const [a, , , d] = tops();
      expect(d).toBeGreaterThan(a ?? 0);
    });
    const lefts = ['#a', '#b', '#c'].map(
      (id) => el.querySelector(id)?.getBoundingClientRect().left,
    );
    expect(new Set(lefts).size).toBe(3);
  });
});
