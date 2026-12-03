import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createTheme } from '@mui/material/styles';
import { flush, settle } from '../../../test/act';
import { ThemeProbe } from '../../../test/theme-probe';
import { withMuiTheme } from '../providers/features';
import { provideMui } from '../providers/provide-mui';
import { injectColorScheme } from './inject-color-scheme';

const themed = createTheme({ cssVariables: true, colorSchemes: { dark: true } });

@Component({
  imports: [ThemeProbe],
  template: '<test-theme-probe />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly scheme = injectColorScheme();
}

describe('injectColorScheme', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    localStorage.clear();
  });

  it('follows the mode of a theme with color schemes and sets it', async () => {
    TestBed.configureTestingModule({ providers: [provideMui(withMuiTheme(themed))] });
    const fixture = TestBed.createComponent(Host);
    await settle();
    const { scheme } = fixture.componentInstance;
    await vi.waitFor(() => expect(scheme.mode()).toBe('system'));

    scheme.setMode('dark');
    await flush();

    await vi.waitFor(() => expect(scheme.mode()).toBe('dark'));
    expect(scheme.colorScheme()).toBe('dark');
  });

  it('has no mode with a theme that has no color schemes', async () => {
    TestBed.configureTestingModule({ providers: [provideMui(withMuiTheme(createTheme()))] });
    const fixture = TestBed.createComponent(Host);
    await settle();
    expect(fixture.componentInstance.scheme.mode()).toBeUndefined();
    expect(() => fixture.componentInstance.scheme.setMode('dark')).not.toThrow();
  });

  it('works without any provider: no mode', () => {
    TestBed.configureTestingModule({});
    const fixture = TestBed.createComponent(Host);
    expect(fixture.componentInstance.scheme.mode()).toBeUndefined();
  });
});
