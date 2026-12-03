import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiPortal } from './portal';

@Component({
  imports: [MuiPortal],
  template: `<mui-portal [container]="target()" [disablePortal]="inline()"
    ><i id="moved">Moved</i></mui-portal
  >`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly target = signal<Element | null>(null);
  readonly inline = signal(false);
}

describe('MuiPortal', () => {
  const target = document.createElement('div');
  beforeEach(() => document.body.appendChild(target));
  afterEach(() => {
    target.remove();
    TestBed.resetTestingModule();
  });

  it('renders the content in the container, outside the host', async () => {
    const { fixture, el } = await renderHost(Host);
    fixture.componentInstance.target.set(target);
    await vi.waitFor(() => expect(target.querySelector('#moved')).not.toBeNull());
    expect(el.querySelector('#moved')).toBeNull();
  });

  it('keeps the content in place with `disablePortal`', async () => {
    const { fixture, el } = await renderHost(Host);
    fixture.componentInstance.target.set(target);
    fixture.componentInstance.inline.set(true);
    await vi.waitFor(() => expect(el.querySelector('#moved')).not.toBeNull());
    expect(target.querySelector('#moved')).toBeNull();
  });
});
