import { ChangeDetectionStrategy, Component } from '@angular/core';
import { renderHost } from '../../../test/render';
import { MuiTabContext } from '../tab-context/tab-context';
import { MuiTabPanel } from './tab-panel';

@Component({
  imports: [MuiTabContext, MuiTabPanel],
  template: `
    <mui-tab-context value="1">
      <mui-tab-panel id="shown" value="1" className="mine" aria-label="First">One</mui-tab-panel>
      <mui-tab-panel value="2">Two</mui-tab-panel>
      <mui-tab-panel value="3" [keepMounted]="true">Three</mui-tab-panel>
    </mui-tab-context>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('MuiTabPanel', () => {
  it('passes className and the DOM attributes to the panel', async () => {
    const { el } = await renderHost(Host);
    const panel = el.querySelector('#shown');
    expect(panel?.classList.contains('mine')).toBe(true);
    expect(panel?.getAttribute('aria-label')).toBe('First');
    expect(el.querySelectorAll('#shown').length).toBe(1);
  });

  it('renders the content only for the selected value, unless keepMounted is set', async () => {
    const { el } = await renderHost(Host);
    const text = [...el.querySelectorAll('[role="tabpanel"]')].map((panel) => panel.textContent);
    expect(text).toEqual(['One', '', 'Three']);
  });
});
