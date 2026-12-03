import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createTheme } from '@mui/material/styles';
import { provideMui, withMuiTheme, withStyledEngine } from 'ngx-mui-material';
import { renderHost } from '../../../test/render';
import { MuiCssBaseline } from './css-baseline';

@Component({
  imports: [MuiCssBaseline],
  template: '<mui-css-baseline />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

// Global styles go through Emotion: only a real browser applies them to the page (D8). A cache key
// of its own keeps the styles apart from specs that remove the shared sheet's <style> tags.
describe('MuiCssBaseline (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.head.querySelectorAll('style[data-emotion^="cssb"]').forEach((node) => node.remove());
  });

  it('paints the page with the theme background', async () => {
    const theme = createTheme({ palette: { background: { default: 'rgb(18, 52, 86)' } } });
    await renderHost(Host, [provideMui(withStyledEngine({ key: 'cssb' }), withMuiTheme(theme))]);
    await vi.waitFor(() =>
      expect(getComputedStyle(document.body).backgroundColor).toBe('rgb(18, 52, 86)'),
    );
  });
});
