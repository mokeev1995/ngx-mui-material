import { CSP_NONCE, ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { settle } from '../../../test/act';
import { ThemeProbe } from '../../../test/theme-probe';
import { withCssBaseline, withStyledEngine } from './features';
import { provideMui } from './provide-mui';

@Component({
  imports: [ThemeProbe],
  template: '<test-theme-probe />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

// In jsdom (Node) MUI's global styles load a second, CommonJS instance of @emotion/react that
// ignores the cache from context; this needs a real browser.
describe('withStyledEngine (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head
      .querySelectorAll('style[data-emotion], meta[name="mui-insertion-point"]')
      .forEach((node) => node.remove());
  });

  it('uses its cache key and the Angular CSP nonce for every MUI style', async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: CSP_NONCE, useValue: 'n0nce' },
        provideMui(withStyledEngine({ key: 'app' }), withCssBaseline()),
      ],
    });
    TestBed.createComponent(Host);
    await settle();

    const styles = [...document.head.querySelectorAll('style[data-emotion]')];
    expect(styles.length).toBeGreaterThan(0);
    for (const style of styles) {
      expect(style.getAttribute('data-emotion')).toMatch(/^app/);
      expect(style.getAttribute('nonce')).toBe('n0nce');
    }
  });

  it('injectFirst puts all MUI styles, global ones included, before the existing styles of <head>', async () => {
    const marker = document.createElement('style');
    document.head.appendChild(marker);
    try {
      TestBed.configureTestingModule({
        providers: [provideMui(withStyledEngine({ injectFirst: true }), withCssBaseline())],
      });
      TestBed.createComponent(Host);
      await settle();

      const children = [...document.head.children];
      const first = document.head.querySelector('style[data-emotion]');
      expect(first).not.toBeNull();
      const last = [...document.head.querySelectorAll('style[data-emotion]')].at(-1);
      expect(children.indexOf(first!)).toBeLessThan(children.indexOf(marker));
      expect(children.indexOf(last!)).toBeLessThan(children.indexOf(marker));
    } finally {
      marker.remove();
    }
  });
});
