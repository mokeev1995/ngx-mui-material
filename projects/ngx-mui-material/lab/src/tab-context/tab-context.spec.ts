import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiTab } from 'ngx-mui-material/material';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiTabList } from '../tab-list/tab-list';
import { MuiTabPanel } from '../tab-panel/tab-panel';
import { MuiTabContext } from './tab-context';

// The context renders no element and its list and panels need it, so there is no contract test: the
// composition below covers its `value`.
@Component({
  imports: [MuiTabContext, MuiTabList, MuiTab, MuiTabPanel],
  template: `
    <mui-tab-context [(value)]="value">
      <mui-tab-list aria-label="Sections" (changed)="log.push($event)">
        <mui-tab label="One" value="1" />
        <mui-tab label="Two" value="2" />
      </mui-tab-list>
      <mui-tab-panel value="1">First</mui-tab-panel>
      <mui-tab-panel value="2" [keepMounted]="true">Second</mui-tab-panel>
    </mui-tab-context>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Sections {
  readonly value = signal('1');
  readonly log: unknown[] = [];
}

describe('MuiTabContext with MuiTabList and MuiTabPanel', () => {
  it('shows the panel of the selected tab and hides the others', async () => {
    const { el } = await renderHost(Sections);
    const panels = [...el.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
    expect(panels.map((panel) => panel.hidden)).toEqual([false, true]);
    expect(panels[0]?.textContent).toBe('First');
  });

  it('links each tab to its panel', async () => {
    const { el } = await renderHost(Sections);
    const tab = el.querySelector('[role="tab"]');
    const panel = el.querySelector('[role="tabpanel"]');
    expect(tab?.getAttribute('aria-controls')).toBe(panel?.id);
    expect(panel?.getAttribute('aria-labelledby')).toBe(tab?.id);
  });

  it('switches the panel and updates [(value)] when a tab is clicked', async () => {
    const { el, host } = await renderHost(Sections);
    el.querySelectorAll<HTMLElement>('[role="tab"]')[1]?.click();
    await settle();
    expect(host.value()).toBe('2');
    expect(host.log).toEqual(['2']);
    const panels = [...el.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
    expect(panels.map((panel) => panel.hidden)).toEqual([true, false]);
  });

  it('keeps a panel with keepMounted in the DOM while hidden', async () => {
    const { el } = await renderHost(Sections);
    expect(el.querySelectorAll('[role="tabpanel"]')[1]?.textContent).toBe('Second');
  });
});
