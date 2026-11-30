import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost, renderWrapper } from '../../../test/render';
import { MuiSnackbarContent } from './snackbar-content';

describeWrapperContract({
  wrapper: MuiSnackbarContent,
  root: '.MuiSnackbarContent-root',
  required: { message: 'Saved' },
  inputs: { className: ['one', 'two'] },
});

@Component({
  imports: [MuiSnackbarContent, ReactSlot],
  template: `
    <mui-snackbar-content id="a" message="Note">
      <ng-template reactSlot="action"><button class="undo">Undo</button></ng-template>
    </mui-snackbar-content>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('MuiSnackbarContent', () => {
  it('shows the message with the alert role', async () => {
    const { host } = await renderWrapper(MuiSnackbarContent, { inputs: { message: 'Saved' } });
    expect(host.querySelector('.MuiSnackbarContent-message')?.textContent).toBe('Saved');
    expect(host.querySelector('.MuiSnackbarContent-root')?.getAttribute('role')).toBe('alert');
  });

  it('renders the action template in the action area', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('.MuiSnackbarContent-action .undo')?.textContent).toBe('Undo');
  });
});
