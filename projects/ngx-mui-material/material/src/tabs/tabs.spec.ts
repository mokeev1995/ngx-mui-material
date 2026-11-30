import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiTab } from '../tab/tab';
import { MuiTabs } from './tabs';

describeWrapperContract({
  wrapper: MuiTabs,
  root: '.MuiTabs-root',
  ariaLabelTarget: '.MuiTabs-list',
  inputs: {
    textColor: ['primary', 'secondary'],
    orientation: ['horizontal', 'vertical'],
    className: ['one', 'two'],
  },
  noClick: true,
});

@Component({
  imports: [MuiTabs, MuiTab],
  template: `<mui-tabs
    id="tabs"
    aria-label="Sections"
    [(value)]="value"
    (valueChange)="changes.push($event)"
  >
    <mui-tab label="One" value="one">
      <ng-template #icon><i class="icon">1</i></ng-template>
    </mui-tab>
    <mui-tab label="Two" value="two" />
    @for (extra of extras(); track extra) {
      <mui-tab [label]="extra" [value]="extra" />
    }
  </mui-tabs>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly value = signal<unknown>('one');
  readonly extras = signal<string[]>([]);
  readonly changes: unknown[] = [];
}

const tabs = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('.MuiTab-root')];

describe('MuiTabs', () => {
  it('renders its tabs in template order in a tablist, the one matching [(value)] selected', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('[role="tablist"]')).not.toBeNull();
    expect(tabs(el).map((t) => t.textContent)).toEqual(['1One', 'Two']);
    expect(tabs(el).map((t) => t.getAttribute('aria-selected'))).toEqual(['true', 'false']);
  });

  it('puts the tab icon template in the tab', async () => {
    const { el } = await renderHost(Host);
    expect(tabs(el)[0]?.querySelector('.icon')?.textContent).toBe('1');
  });

  it('writes the clicked tab value to the model and emits valueChange', async () => {
    const { el, host } = await renderHost(Host);
    tabs(el)[1]?.click();
    await flush();
    expect(host.value()).toBe('two');
    expect(host.changes).toEqual(['two']);
    expect(tabs(el).map((t) => t.getAttribute('aria-selected'))).toEqual(['false', 'true']);
  });

  it('keeps tabs added with @for', async () => {
    const { el, host } = await renderHost(Host);
    host.extras.set(['Three']);
    await flush();
    expect(tabs(el).map((t) => t.textContent)).toEqual(['1One', 'Two', 'Three']);
  });
});
