import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiGrow } from './grow';

@Component({
  imports: [MuiGrow],
  template: `<mui-grow [in]="show()"><b id="box">Box</b></mui-grow>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly show = signal(true);
}

const wrapper = (el: HTMLElement) => el.querySelector<HTMLElement>('[data-nri-content]')!;

describe('MuiGrow', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('grows the content in and out with `in`', async () => {
    const { fixture, el } = await renderHost(Host);
    await vi.waitFor(() => expect(wrapper(el).style.opacity).toBe('1'));
    await vi.waitFor(() => expect(wrapper(el).style.transform).toBe('none'));

    fixture.componentInstance.show.set(false);
    await vi.waitFor(() => expect(wrapper(el).style.opacity).toBe('0'));
    await vi.waitFor(() => expect(wrapper(el).style.visibility).toBe('hidden'));
    expect(wrapper(el).style.transform).toContain('scale(0.75');
  });
});
