import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiTab } from 'ngx-mui-material/material';
import { renderHost } from '../../../test/render';
import { MuiTabContext } from '../tab-context/tab-context';
import { MuiTabList } from './tab-list';

@Component({
  imports: [MuiTabContext, MuiTabList, MuiTab],
  template: `
    <mui-tab-context value="1">
      <mui-tab-list
        id="list"
        aria-label="Sections"
        variant="fullWidth"
        orientation="vertical"
        className="mine"
      >
        <mui-tab label="One" value="1" />
        <mui-tab label="Two" value="2" />
      </mui-tab-list>
    </mui-tab-context>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('MuiTabList', () => {
  it('passes its inputs to the MUI tabs', async () => {
    const { el } = await renderHost(Host);
    const root = el.querySelector('.MuiTabs-root');
    expect(root?.classList.contains('mine')).toBe(true);
    expect(root?.classList.contains('MuiTabs-vertical')).toBe(true);
    expect(el.querySelector('[role="tablist"]')?.getAttribute('aria-label')).toBe('Sections');
  });

  it('renders its tabs and marks the one of the context', async () => {
    const { el } = await renderHost(Host);
    const tabs = [...el.querySelectorAll('[role="tab"]')];
    expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['true', 'false']);
  });
});
