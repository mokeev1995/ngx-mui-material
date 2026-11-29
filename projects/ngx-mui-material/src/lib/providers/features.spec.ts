import { CSP_NONCE, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { EmotionCache } from '@emotion/cache';
import { withStyledEngine } from './features';

/** Evaluates the props of the feature's React provider, as the shared React tree would. */
function cacheOf(feature: ReturnType<typeof withStyledEngine>): EmotionCache {
  const props = TestBed.runInInjectionContext(() => feature.ɵreact[0]!.props()) as {
    value: EmotionCache;
  };
  return props.value;
}

describe('withStyledEngine', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('meta[name="mui-insertion-point"]').forEach((m) => m.remove());
  });

  it('creates an Emotion cache with the key "mui" by default, or the given key', () => {
    expect(cacheOf(withStyledEngine()).key).toBe('mui');
    expect(cacheOf(withStyledEngine({ key: 'app' })).key).toBe('app');
  });

  it('uses the Angular CSP nonce', () => {
    TestBed.configureTestingModule({ providers: [{ provide: CSP_NONCE, useValue: 'abc' }] });
    expect(cacheOf(withStyledEngine()).sheet.nonce).toBe('abc');
  });

  it('injectFirst adds one insertion point at the start of <head>', () => {
    cacheOf(withStyledEngine({ injectFirst: true }));
    cacheOf(withStyledEngine({ injectFirst: true }));
    const points = document.head.querySelectorAll('meta[name="mui-insertion-point"]');
    expect(points).toHaveLength(1);
    expect(document.head.firstElementChild).toBe(points[0]);
  });

  it('does not touch <head> on the server', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    cacheOf(withStyledEngine({ injectFirst: true }));
    expect(document.head.querySelector('meta[name="mui-insertion-point"]')).toBeNull();
  });
});
