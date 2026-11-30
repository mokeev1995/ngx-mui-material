import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost, renderWrapper } from '../../../test/render';
import { MuiAlert } from './alert';

describeWrapperContract({
  wrapper: MuiAlert,
  root: '.MuiAlert-root',
  inputs: {
    severity: ['success', 'error'],
    variant: ['standard', 'filled'],
    color: ['info', 'warning'],
  },
  outputs: {
    closed: (root) =>
      root
        .querySelector('.MuiAlert-action button')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true })),
  },
  required: { closable: true },
  content: 'Saved',
});

@Component({
  imports: [MuiAlert, ReactSlot],
  template: `
    <mui-alert id="action" severity="info">
      Update available
      <ng-template reactSlot="action"><button class="act">Retry</button></ng-template>
    </mui-alert>
    <mui-alert id="plain" severity="info">Plain</mui-alert>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('MuiAlert', () => {
  it('has the alert role', async () => {
    const { host } = await renderWrapper(MuiAlert, { content: 'Saved' });
    expect(host.querySelector('.MuiAlert-root')?.getAttribute('role')).toBe('alert');
  });

  it('shows the close button when closable', async () => {
    const { host } = await renderWrapper(MuiAlert, { inputs: { closable: true } });
    expect(host.querySelector('.MuiAlert-action')).not.toBeNull();
  });

  it('shows no close button by default', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('#plain .MuiAlert-action')).toBeNull();
  });

  it('renders the action template in the action area', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('#action .MuiAlert-action .act')?.textContent).toBe('Retry');
  });
});
