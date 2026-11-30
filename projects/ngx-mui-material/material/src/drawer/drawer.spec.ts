import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiDrawer } from './drawer';

describeWrapperContract({
  wrapper: MuiDrawer,
  root: '.MuiDrawer-root',
  required: { variant: 'permanent' },
  inputs: {
    anchor: ['left', 'right'],
    className: ['one', 'two'],
  },
  content: 'Content',
  noClick: true,
});

@Component({
  imports: [MuiDrawer],
  template: `<mui-drawer
    [open]="open()"
    [anchor]="anchor()"
    (closed)="reasons.push($event)"
    [slotProps]="{ root: { disablePortal: true } }"
  >
    <p id="inside">Menu</p>
  </mui-drawer>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly open = signal(true);
  readonly anchor = signal<'left' | 'right'>('left');
  readonly reasons: unknown[] = [];
}

describe('MuiDrawer', () => {
  it('shows the content in a paper while open, anchored where asked', async () => {
    const { el, host } = await renderHost(Host);
    expect(el.querySelector('.MuiDrawer-paper #inside')?.textContent).toBe('Menu');
    expect(el.querySelector('.MuiDrawer-root')?.classList.contains('MuiDrawer-anchorLeft')).toBe(
      true,
    );
    host.anchor.set('right');
    await flush();
    expect(el.querySelector('.MuiDrawer-root')?.classList.contains('MuiDrawer-anchorRight')).toBe(
      true,
    );
  });

  it('emits closed with the reason on a backdrop click and follows [open]', async () => {
    const { el, host } = await renderHost(Host);
    el.querySelector<HTMLElement>('.MuiBackdrop-root')!.click();
    await flush();
    expect(host.reasons).toEqual(['backdropClick']);
    host.open.set(false);
    await vi.waitFor(() => expect(el.querySelector('#inside')).toBeNull());
  });
});
