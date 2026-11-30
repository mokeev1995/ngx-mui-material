import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiSpeedDialAction } from '../speed-dial-action/speed-dial-action';
import { MuiSpeedDialIcon } from '../speed-dial-icon/speed-dial-icon';
import { MuiSpeedDial } from './speed-dial';

describeWrapperContract({
  wrapper: MuiSpeedDial,
  root: '.MuiSpeedDial-root',
  required: { ariaLabel: 'Actions' },
  inputs: {
    direction: ['up', 'down'],
    hidden: [true, false],
    className: ['one', 'two'],
  },
  noClick: true,
});

@Component({
  imports: [MuiSpeedDial, MuiSpeedDialAction, MuiSpeedDialIcon],
  template: `<mui-speed-dial
    ariaLabel="Actions"
    [open]="open()"
    (opened)="opened.push($event)"
    (closed)="closed.push($event)"
  >
    <mui-speed-dial-icon />
    <mui-speed-dial-action tooltipTitle="Copy" (click)="clicks.push('copy')">
      <ng-template #icon><i class="copy">C</i></ng-template>
    </mui-speed-dial-action>
    <mui-speed-dial-action tooltipTitle="Print" />
  </mui-speed-dial>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly open = signal(true);
  readonly opened: unknown[] = [];
  readonly closed: unknown[] = [];
  readonly clicks: string[] = [];
}

describe('MuiSpeedDial', () => {
  it('renders the speed dial icon in the trigger and its actions in the menu', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('.MuiSpeedDial-fab .MuiSpeedDialIcon-root')).not.toBeNull();
    expect(el.querySelectorAll('.MuiSpeedDialAction-fab')).toHaveLength(2);
    expect(el.querySelector('[role="menu"]')).not.toBeNull();
  });

  it('puts the action icon template in the action', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('.MuiSpeedDialAction-fab .copy')?.textContent).toBe('C');
  });

  it('passes a click on an action to its (click)', async () => {
    const { el, host } = await renderHost(Host);
    el.querySelector<HTMLElement>('.MuiSpeedDialAction-fab')!.click();
    await flush();
    expect(host.clicks).toEqual(['copy']);
  });

  it('tells the speed dial icon whether the dial is open', async () => {
    const { el, host } = await renderHost(Host);
    expect(
      el.querySelector('.MuiSpeedDialIcon-root')?.classList.contains('MuiSpeedDialIcon-openIcon'),
    ).toBe(false);
    host.open.set(false);
    await flush();
    expect(el.querySelectorAll('.MuiSpeedDialAction-fabClosed').length).toBe(2);
  });
});
