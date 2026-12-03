import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMui, withStyledEngine } from 'ngx-mui-material';
import { renderHost } from '../../../test/render';
import { MuiModal } from './modal';

@Component({
  imports: [MuiModal],
  template: `<mui-modal [open]="open()" (closed)="reasons.push($event)">
    <div id="panel"><button id="inner">Inner</button></div>
  </mui-modal>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly open = signal(true);
  readonly reasons: string[] = [];
}

describe('MuiModal (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.body.querySelectorAll('.MuiModal-root').forEach((node) => node.remove());
    // Leave no MUI styles behind for the specs that count them.
    document.head.querySelectorAll('style[data-emotion^="modal"]').forEach((node) => node.remove());
  });

  it('moves focus into the content and keeps it there', async () => {
    await renderHost(Host, [provideMui(withStyledEngine({ key: 'modal' }))]);
    await vi.waitFor(() => expect(document.querySelector('.MuiModal-root')).not.toBeNull());
    await vi.waitFor(() =>
      expect(document.querySelector('.MuiModal-root')?.contains(document.activeElement)).toBe(true),
    );
  });

  it('closes with the Escape key and reports the reason', async () => {
    const { host } = await renderHost(Host, [provideMui(withStyledEngine({ key: 'modal' }))]);
    await vi.waitFor(() => expect(document.querySelector('.MuiModal-root')).not.toBeNull());
    document.activeElement?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    await vi.waitFor(() => expect(host.reasons).toEqual(['escapeKeyDown']));
  });
});
