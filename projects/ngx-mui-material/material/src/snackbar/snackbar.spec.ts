import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost, renderWrapper } from '../../../test/render';
import { MuiSnackbar } from './snackbar';

describeWrapperContract({
  wrapper: MuiSnackbar,
  root: '.MuiSnackbar-root',
  required: { open: true, message: 'Saved' },
  inputs: {
    anchorOrigin: [
      { vertical: 'bottom', horizontal: 'left' },
      { vertical: 'top', horizontal: 'center' },
    ],
    autoHideDuration: [1000, 2000],
  },
  outputs: {
    closed: (root) =>
      root
        .querySelector('.MuiSnackbar-root')
        ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) ??
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })),
  },
  noClick: true,
});

@Component({
  imports: [MuiSnackbar, ReactSlot],
  template: `
    <mui-snackbar
      [open]="open()"
      message="Archived"
      [autoHideDuration]="20"
      (closed)="reasons.push($event)"
    >
      <ng-template reactSlot="action"><button class="undo">Undo</button></ng-template>
    </mui-snackbar>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly open = signal(true);
  readonly reasons: unknown[] = [];
}

describe('MuiSnackbar', () => {
  it('shows the message and renders nothing while closed', async () => {
    const shown = await renderWrapper(MuiSnackbar, { inputs: { open: true, message: 'Saved' } });
    expect(shown.host.textContent).toContain('Saved');
    await shown.setInput('open', false);
    await vi.waitFor(() => expect(shown.host.querySelector('.MuiSnackbar-root')).toBeNull());
  });

  it('renders the action template', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('.MuiSnackbar-root .undo')?.textContent).toBe('Undo');
  });

  it('emits `timeout` after autoHideDuration', async () => {
    const { host } = await renderHost(Host);
    await vi.waitFor(() => expect(host.reasons).toEqual(['timeout']));
    await flush();
  });
});
