import {
  EnvironmentInjector,
  signal,
  PLATFORM_ID,
  createEnvironmentInjector,
  runInInjectionContext,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createTheme } from '@mui/material/styles';
import { provideMui } from '../providers/provide-mui';
import { withMuiTheme } from '../providers/features';
import { muiMediaQuery } from './mui-media-query';

/** A controllable `matchMedia`: queries listed in `matching` match. */
function fakeMatchMedia() {
  const listeners = new Map<string, Set<(event: { matches: boolean }) => void>>();
  const matching = new Set<string>();
  const queries: string[] = [];
  const matchMedia = (query: string) => {
    queries.push(query);
    return {
      get matches() {
        return matching.has(query);
      },
      addEventListener: (_type: string, listener: (event: { matches: boolean }) => void) => {
        if (!listeners.has(query)) listeners.set(query, new Set());
        listeners.get(query)!.add(listener);
      },
      removeEventListener: (_type: string, listener: (event: { matches: boolean }) => void) =>
        listeners.get(query)?.delete(listener),
    };
  };
  return {
    matchMedia,
    queries,
    listenerCount: (query: string) => listeners.get(query)?.size ?? 0,
    set(query: string, matches: boolean) {
      if (matches) matching.add(query);
      else matching.delete(query);
      listeners.get(query)?.forEach((listener) => listener({ matches }));
    },
  };
}

describe('muiMediaQuery', () => {
  let media: ReturnType<typeof fakeMatchMedia>;

  beforeEach(() => {
    media = fakeMatchMedia();
    vi.stubGlobal('matchMedia', media.matchMedia);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    TestBed.resetTestingModule();
  });

  it('starts with the current match and follows changes', () => {
    media.set('(min-width:600px)', true);
    const matches = TestBed.runInInjectionContext(() => muiMediaQuery('(min-width:600px)'));
    expect(matches()).toBe(true);
    TestBed.tick(); // the listener is attached when the effect first runs

    media.set('(min-width:600px)', false);
    expect(matches()).toBe(false);
  });

  it('accepts a function of the theme and strips the "@media" prefix', () => {
    TestBed.configureTestingModule({ providers: [provideMui(withMuiTheme(createTheme()))] });
    const matches = TestBed.runInInjectionContext(() =>
      muiMediaQuery((theme) => theme.breakpoints.up('md')),
    );
    expect(matches()).toBe(false);
    expect(media.queries).toContain('(min-width:900px)');
  });

  it('stops listening when the injection context is destroyed', () => {
    const child = createEnvironmentInjector([], TestBed.inject(EnvironmentInjector));
    runInInjectionContext(child, () => muiMediaQuery('(orientation: portrait)'));
    TestBed.tick();
    expect(media.listenerCount('(orientation: portrait)')).toBe(1);

    child.destroy();

    expect(media.listenerCount('(orientation: portrait)')).toBe(0);
  });

  it('is false on the server and does not touch matchMedia', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    const matches = TestBed.runInInjectionContext(() => muiMediaQuery('(min-width:600px)'));
    expect(matches()).toBe(false);
    expect(media.queries).toEqual([]);
  });
});

describe('muiMediaQuery without matchMedia', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('is false when the environment has no matchMedia', () => {
    vi.stubGlobal('matchMedia', undefined);
    try {
      const matches = TestBed.runInInjectionContext(() => muiMediaQuery('(min-width:600px)'));
      expect(matches()).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('muiMediaQuery with a changing theme', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    TestBed.resetTestingModule();
  });

  it('follows the query when the theme changes', () => {
    const media = fakeMatchMedia();
    vi.stubGlobal('matchMedia', media.matchMedia);
    const theme = signal(createTheme());
    TestBed.configureTestingModule({ providers: [provideMui(withMuiTheme(() => theme()))] });
    const matches = TestBed.runInInjectionContext(() =>
      muiMediaQuery((t) => t.breakpoints.up('md')),
    );
    media.set('(min-width:1000px)', true);

    theme.set(
      createTheme({ breakpoints: { values: { xs: 0, sm: 600, md: 1000, lg: 1200, xl: 1536 } } }),
    );
    TestBed.tick();

    expect(matches()).toBe(true);
    expect(media.listenerCount('(min-width:900px)')).toBe(0);
    expect(media.listenerCount('(min-width:1000px)')).toBe(1);
  });
});
