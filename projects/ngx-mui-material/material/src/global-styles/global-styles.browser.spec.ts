import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMui, withStyledEngine } from 'ngx-mui-material';
import { renderHost } from '../../../test/render';
import { MuiGlobalStyles } from './global-styles';

@Component({
  imports: [MuiGlobalStyles],
  template: '<mui-global-styles [styles]="styles()" />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly styles = signal({ body: { color: 'rgb(9, 8, 7)' } });
}

// Global styles go through Emotion: only a real browser applies them to the page (D8). A cache key
// of its own keeps the styles apart from specs that remove the shared sheet's <style> tags.
describe('MuiGlobalStyles (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion^="gsty"]').forEach((node) => node.remove());
  });

  it('applies the styles to the page and follows changes', async () => {
    const { host } = await renderHost(Host, [provideMui(withStyledEngine({ key: 'gsty' }))]);
    await vi.waitFor(() => expect(getComputedStyle(document.body).color).toBe('rgb(9, 8, 7)'));

    host.styles.set({ body: { color: 'rgb(1, 2, 3)' } });
    await vi.waitFor(() => expect(getComputedStyle(document.body).color).toBe('rgb(1, 2, 3)'));
  });
});
