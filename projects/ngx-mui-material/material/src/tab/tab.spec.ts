import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiTabs } from '../tabs/tabs';
import { MuiTab } from './tab';

@Component({
  imports: [MuiTabs, MuiTab],
  template: `<mui-tabs value="a">
    <mui-tab
      id="first"
      value="a"
      [label]="label()"
      [className]="cls()"
      [disabled]="disabled()"
      (click)="clicks.push('a')"
    />
    <mui-tab value="b" label="B" iconPosition="start" icon="★" />
  </mui-tabs>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly label = signal('One');
  readonly cls = signal('first-class');
  readonly disabled = signal(false);
  readonly clicks: string[] = [];
}

describe('MuiTab', () => {
  it('renders in place in its tabs: label, class and DOM attributes on the tab button', async () => {
    const { el, host } = await renderHost(Host);
    const tab = el.querySelector<HTMLElement>('#first')!;
    expect(tab.getAttribute('role')).toBe('tab');
    expect(tab.textContent).toBe('One');
    expect(tab.classList.contains('first-class')).toBe(true);
    host.label.set('Uno');
    host.disabled.set(true);
    await flush();
    expect(el.querySelector('#first')).toBe(tab);
    expect(tab.textContent).toBe('Uno');
    expect(tab.classList.contains('Mui-disabled')).toBe(true);
  });

  it('passes a click to its (click)', async () => {
    const { el, host } = await renderHost(Host);
    el.querySelector<HTMLElement>('#first')!.click();
    expect(host.clicks).toEqual(['a']);
  });

  it('shows an icon given as a string next to the label', async () => {
    const { el } = await renderHost(Host);
    const tab = el.querySelectorAll('.MuiTab-root')[1]!;
    expect(tab.textContent).toContain('★');
    expect(tab.textContent).toContain('B');
  });
});
