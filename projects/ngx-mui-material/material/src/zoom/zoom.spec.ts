import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiZoom } from './zoom';

@Component({
  imports: [MuiZoom],
  template: `<mui-zoom [in]="show()"><b id="box">Box</b></mui-zoom>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly show = signal(true);
}

const wrapper = (el: HTMLElement) => el.querySelector<HTMLElement>('[data-nri-content]')!;

describe('MuiZoom', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('zooms the content in and out with `in`', async () => {
    const { fixture, el } = await renderHost(Host);
    await vi.waitFor(() => expect(wrapper(el).style.transform).toBe('none'));

    fixture.componentInstance.show.set(false);
    await vi.waitFor(() => expect(wrapper(el).style.transform).toBe('scale(0)'));
    await vi.waitFor(() => expect(wrapper(el).style.visibility).toBe('hidden'));
  });
});
