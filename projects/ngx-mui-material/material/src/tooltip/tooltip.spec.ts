import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiIconButton } from '../icon-button/icon-button';
import { MuiTooltip } from './tooltip';

describeWrapperContract({
  wrapper: MuiTooltip,
  root: '[data-mui-tooltip-anchor]',
  required: { title: 'Hint' },
  inputs: {
    placement: ['top', 'bottom'],
    arrow: [false, true],
  },
  content: 'Anchor',
  noClick: true,
});

@Component({
  imports: [MuiTooltip, MuiIconButton, ReactSlot],
  template: `
    <mui-tooltip id="string" title="Plain hint" [enterDelay]="0" (opened)="opened.set(true)">
      <button id="button">Hover me</button>
    </mui-tooltip>
    <mui-tooltip id="named" title="Named" [enterDelay]="0">
      <mui-icon-button aria-label="Delete item">x</mui-icon-button>
    </mui-tooltip>
    <mui-tooltip id="rich" [enterDelay]="0">
      <ng-template reactSlot="title"><b class="rich">Rich</b> hint</ng-template>
      <button id="rich-button">Rich</button>
    </mui-tooltip>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly opened = signal(false);
}

const tooltip = () => document.body.querySelector<HTMLElement>('[role="tooltip"]');
const hover = (el: HTMLElement) => el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));

describe('MuiTooltip', () => {
  afterEach(() => document.body.querySelectorAll('[role="tooltip"]').forEach((n) => n.remove()));

  it('shows the title when the anchor is hovered and reports it', async () => {
    const { el, host } = await renderHost(Host);
    expect(tooltip()).toBeNull();
    hover(el.querySelector('#button')!);
    await flush();
    expect(tooltip()?.textContent).toBe('Plain hint');
    expect(host.opened()).toBe(true);
  });

  it('renders a title template', async () => {
    const { el } = await renderHost(Host);
    hover(el.querySelector('#rich-button')!);
    await flush();
    expect(tooltip()?.querySelector('.rich')?.textContent).toBe('Rich');
    expect(tooltip()?.textContent).toBe('Rich hint');
  });

  it('keeps the DOM attributes of a wrapper inside the tooltip', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('#named button')?.getAttribute('aria-label')).toBe('Delete item');
  });

  it('does not put the title on the host element', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('mui-tooltip')?.getAttribute('title')).toBeNull();
  });
});
