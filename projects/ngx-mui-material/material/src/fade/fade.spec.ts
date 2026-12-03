import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiFade } from './fade';

@Component({
  imports: [MuiFade],
  template: `<mui-fade [in]="show()" [unmountOnExit]="unmount()" (exited)="exited.push(1)">
    <b id="box">Box</b>
  </mui-fade>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly show = signal(true);
  readonly unmount = signal(false);
  readonly exited: number[] = [];
}

/** The element the transition styles: the content wrapper must be a real box. */
const wrapper = (el: HTMLElement) => el.querySelector<HTMLElement>('[data-nri-content]')!;

describe('MuiFade', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('shows the content while `in` and fades it out when `in` turns false', async () => {
    const { fixture, el } = await renderHost(Host);
    await vi.waitFor(() => expect(wrapper(el).style.opacity).toBe('1'));
    expect(wrapper(el).style.display).toBe('block');

    fixture.componentInstance.show.set(false);
    await vi.waitFor(() => expect(wrapper(el).style.opacity).toBe('0'));
    await vi.waitFor(() => expect(wrapper(el).style.visibility).toBe('hidden'));
  });

  it('emits `exited` when the content has faded out', async () => {
    const { fixture } = await renderHost(Host);
    fixture.componentInstance.show.set(false);
    await vi.waitFor(() => expect(fixture.componentInstance.exited).toHaveLength(1));
  });

  it('removes the content with `unmountOnExit`', async () => {
    const { fixture, el } = await renderHost(Host);
    fixture.componentInstance.unmount.set(true);
    fixture.componentInstance.show.set(false);
    await vi.waitFor(() => expect(el.querySelector('#box')).toBeNull());
  });
});
