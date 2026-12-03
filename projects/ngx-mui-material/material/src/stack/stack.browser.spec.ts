import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiStack } from './stack';

@Component({
  imports: [MuiStack],
  template: `<mui-stack [spacing]="2"
    ><div id="first">A</div>
    <div id="second">B</div></mui-stack
  >`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Column {}

// The gap between projected items is layout: jsdom does not compute it.
describe('MuiStack (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('puts the spacing between the projected items', async () => {
    const { el } = await renderHost(Column);
    const first = el.querySelector('#first')?.getBoundingClientRect();
    const second = el.querySelector('#second')?.getBoundingClientRect();
    if (!first || !second) throw new Error('The items are not rendered.');
    // spacing 2 = 16px with the default theme.
    expect(second.top - first.bottom).toBe(16);
  });
});
