import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import Button from '@mui/material/Button';
import { createTheme, useTheme } from '@mui/material/styles';
import { withMuiTheme, type MuiFeature } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { flushReact } from 'ngx-react-interop/testing';
import { createElement } from 'react';
import { muiTestingTheme, provideMuiTesting } from './provide-mui-testing';

function TransitionProbe() {
  const theme = useTheme();
  return createElement(
    'output',
    null,
    `${theme.palette.primary.main}|${theme.transitions.create('color')}`,
  );
}

@Component({
  selector: 'test-probe',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Probe {
  readonly react = injectReactComponent(TransitionProbe);
}

@Component({
  selector: 'test-button',
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestButton {
  readonly react = injectReactComponent(Button);
}

@Component({
  imports: [Probe, TestButton],
  template: '<test-probe /><test-button>Go</test-button>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

afterEach(() => TestBed.resetTestingModule());

describe('provideMuiTesting', () => {
  async function render(...features: MuiFeature[]) {
    TestBed.configureTestingModule({ providers: [provideMuiTesting(...features)] });
    const fixture = TestBed.createComponent(Host);
    await flushReact();
    return fixture.nativeElement as HTMLElement;
  }

  it('turns off transitions and keeps the app theme', async () => {
    const el = await render(
      withMuiTheme(createTheme({ palette: { primary: { main: '#ff0000' } } })),
    );
    expect(el.querySelector('output')?.textContent).toBe('#ff0000|none');
  });

  it('turns off ripples', async () => {
    const el = await render();
    expect(el.querySelector('button')).not.toBeNull();
    expect(el.querySelector('.MuiTouchRipple-root')).toBeNull();
  });
});

describe('muiTestingTheme', () => {
  it('derives a theme without transitions and ripples from any theme', () => {
    const theme = muiTestingTheme(createTheme({ palette: { mode: 'dark' } }));
    expect(theme.palette.mode).toBe('dark');
    expect(theme.transitions.create('color')).toBe('none');
    expect(theme.components?.MuiButtonBase?.defaultProps?.disableRipple).toBe(true);
  });
});
