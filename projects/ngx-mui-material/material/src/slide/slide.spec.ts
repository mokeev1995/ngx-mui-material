import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiSlide } from './slide';

@Component({
  imports: [MuiSlide],
  template: `<mui-slide [in]="show()" [direction]="direction()"><b id="box">Box</b></mui-slide>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly show = signal(true);
  readonly direction = signal<'left' | 'right' | 'up' | 'down'>('up');
}

const wrapper = (el: HTMLElement) => el.querySelector<HTMLElement>('[data-nri-content]')!;

describe('MuiSlide', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('slides the content in and out with `in`', async () => {
    const { fixture, el } = await renderHost(Host);
    await vi.waitFor(() => expect(wrapper(el).style.transform).toBe('none'));
    expect(wrapper(el).style.visibility).toBe('');

    fixture.componentInstance.show.set(false);
    await vi.waitFor(() => expect(wrapper(el).style.visibility).toBe('hidden'));
    expect(wrapper(el).style.transform).toContain('translateY');
  });

  it('slides from the side given by `direction`', async () => {
    const { fixture, el } = await renderHost(Host);
    fixture.componentInstance.direction.set('left');
    fixture.componentInstance.show.set(false);
    await vi.waitFor(() => expect(wrapper(el).style.transform).toContain('translateX'));
  });
});
