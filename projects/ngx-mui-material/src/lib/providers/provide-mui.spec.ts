import {
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  EnvironmentInjector,
  createComponent,
  createEnvironmentInjector,
  inject,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createTheme, type Theme } from '@mui/material/styles';
import { flush, settle } from '../../../test/act';
import { ThemeProbe } from '../../../test/theme-probe';
import { injectMuiTheme } from '../theme/inject-mui-theme';
import { provideMui, provideMuiScope } from './provide-mui';
import { withCssBaseline, withMuiTheme } from './features';

const red = createTheme({ palette: { primary: { main: '#ff0000' } } });
const blue = createTheme({ palette: { primary: { main: '#0000ff' } } });

@Component({
  imports: [ThemeProbe],
  template: '<test-theme-probe />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly theme = injectMuiTheme();
}

async function render(...providers: Parameters<typeof TestBed.configureTestingModule>[0][]) {
  for (const config of providers) TestBed.configureTestingModule(config);
  const fixture = TestBed.createComponent(Host);
  await settle();
  const el = fixture.nativeElement as HTMLElement;
  return { fixture, el, probe: () => el.querySelector('[data-testid="theme"]') };
}

function emotionStyles(): string {
  return [...document.head.querySelectorAll('style[data-emotion]')]
    .map((style) => style.textContent ?? '')
    .join('\n');
}

afterEach(async () => {
  TestBed.resetTestingModule();
  // React unmounts Emotion's Global styles after the reset: let it remove its own <style> first.
  await flush();
  document.head.querySelectorAll('style[data-emotion]').forEach((style) => style.remove());
});

describe('provideMui', () => {
  it('works without features: bridges render with the default MUI theme', async () => {
    const { probe } = await render({ providers: [provideMui()] });
    expect(probe()?.textContent).toBe(`${createTheme().palette.primary.main}|light`);
  });

  it('withMuiTheme(theme) gives React the theme', async () => {
    const { probe } = await render({ providers: [provideMui(withMuiTheme(red))] });
    expect(probe()?.textContent).toBe('#ff0000|light');
  });

  it('withMuiTheme(() => signal()) re-renders in place when the signal changes', async () => {
    const current = signal<Theme>(red);
    const { probe } = await render({ providers: [provideMui(withMuiTheme(() => current()))] });
    const before = probe();

    current.set(blue);
    await flush();

    expect(probe()?.textContent).toBe('#0000ff|light');
    expect(probe()).toBe(before);
  });

  it('runs the theme factory in an injection context', async () => {
    const { probe } = await render({
      providers: [
        { provide: 'brand', useValue: blue },
        provideMui(withMuiTheme(() => inject<Theme>('brand' as never))),
      ],
    });
    expect(probe()?.textContent).toBe('#0000ff|light');
  });

  it('injectMuiTheme() returns the configured theme, or the default one', async () => {
    const configured = await render({ providers: [provideMui(withMuiTheme(red))] });
    expect(configured.fixture.componentInstance.theme()).toBe(red);
    TestBed.resetTestingModule();

    const fallback = await render({ providers: [provideMui()] });
    expect(fallback.fixture.componentInstance.theme().palette.primary.main).toBe(
      createTheme().palette.primary.main,
    );
  });

  it('puts CssBaseline inside the theme whatever the order of the features', async () => {
    const theme = createTheme({ palette: { background: { default: '#123456' } } });
    await render({ providers: [provideMui(withCssBaseline(), withMuiTheme(theme))] });
    expect(emotionStyles()).toContain('#123456');
  });
});

describe('provideMuiScope', () => {
  it('overrides the theme inside a child environment (for example a route)', async () => {
    TestBed.configureTestingModule({ providers: [provideMui(withMuiTheme(red))] });
    const parent = TestBed.inject(EnvironmentInjector);
    const child = createEnvironmentInjector([provideMuiScope(withMuiTheme(blue))], parent);

    const ref = createComponent(Host, { environmentInjector: child });
    TestBed.inject(ApplicationRef).attachView(ref.hostView);
    document.body.appendChild(ref.location.nativeElement);
    await settle();

    expect(ref.instance.theme()).toBe(blue);
    expect((ref.location.nativeElement as HTMLElement).textContent).toBe('#0000ff|light');
    ref.destroy();
    child.destroy();
  });
});
