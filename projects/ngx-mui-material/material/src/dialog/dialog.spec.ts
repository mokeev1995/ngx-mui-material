import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { createTheme } from '@mui/material/styles';
import { withMuiTheme } from 'ngx-mui-material';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost, renderWrapper } from '../../../test/render';
import { ThemeProbe } from '../../../test/theme-probe';
import { provideMuiTesting } from 'ngx-mui-material/testing';
import { MuiDialogActions } from '../dialog-actions/dialog-actions';
import { MuiDialogContent } from '../dialog-content/dialog-content';
import { MuiDialogTitle } from '../dialog-title/dialog-title';
import { MuiDialog } from './dialog';

describeWrapperContract({
  wrapper: MuiDialog,
  root: '.MuiDialog-root',
  required: { open: true, disablePortal: true },
  inputs: {
    maxWidth: ['xs', 'lg'],
    fullWidth: [false, true],
    scroll: ['paper', 'body'],
  },
  outputs: {
    closed: (root) =>
      root
        .querySelector('.MuiBackdrop-root')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true })),
  },
  content: 'Hello',
  noClick: true,
});

@Component({
  imports: [MuiDialog, MuiDialogTitle, MuiDialogContent, MuiDialogActions, ThemeProbe],
  template: `
    <mui-dialog [open]="open()" (closed)="reasons.push($event)">
      <mui-dialog-title id="title">Title</mui-dialog-title>
      <mui-dialog-content id="content"><test-theme-probe /></mui-dialog-content>
      <mui-dialog-actions id="actions"><button id="ok">OK</button></mui-dialog-actions>
    </mui-dialog>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly open = signal(true);
  readonly reasons: unknown[] = [];
}

const dialog = () => document.body.querySelector<HTMLElement>('[role="dialog"]');

describe('MuiDialog', () => {
  afterEach(() => document.body.querySelectorAll('.MuiDialog-root').forEach((n) => n.remove()));

  it('renders in a portal on the body, outside the host element', async () => {
    const { el } = await renderHost(Host);
    expect(dialog()).not.toBeNull();
    expect(el.contains(dialog())).toBe(false);
    expect(dialog()?.textContent).toContain('Title');
  });

  it('renders nothing while closed and mounts when opened', async () => {
    const { host } = await renderHost(Host);
    host.open.set(false);
    await vi.waitFor(() => expect(dialog()).toBeNull());
    host.open.set(true);
    await flush();
    expect(dialog()).not.toBeNull();
  });

  it('labels the parts with the dialog sections', async () => {
    await renderHost(Host);
    expect(dialog()?.querySelector('.MuiDialogTitle-root')?.textContent).toBe('Title');
    expect(dialog()?.querySelector('.MuiDialogContent-root')).not.toBeNull();
    expect(dialog()?.querySelector('.MuiDialogActions-root #ok')).not.toBeNull();
  });

  it('emits the reason when the backdrop is clicked', async () => {
    const { host } = await renderHost(Host);
    document.body
      .querySelector('.MuiDialog-container')!
      .dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    document.body
      .querySelector<HTMLElement>('.MuiDialog-container')!
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await flush();
    expect(host.reasons).toEqual(['backdropClick']);
  });

  it('emits the reason when Escape is pressed', async () => {
    const { host } = await renderHost(Host);
    dialog()!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await flush();
    expect(host.reasons).toEqual(['escapeKeyDown']);
  });

  it('shows the dialog content the theme of the application', async () => {
    const theme = createTheme({ palette: { primary: { main: '#ff0000' } } });
    await renderHost(Host, [provideMuiTesting(withMuiTheme(theme))]);
    expect(dialog()?.querySelector('[data-testid="theme"]')?.textContent).toBe('#ff0000|light');
  });

  it('is full screen with fullScreen', async () => {
    const { host } = await renderWrapper(MuiDialog, {
      inputs: { open: true, fullScreen: true, disablePortal: true },
    });
    expect(host.querySelector('.MuiDialog-paperFullScreen')).not.toBeNull();
  });

  it('emits transitionExited after it has closed', async () => {
    const rendered = await renderWrapper(MuiDialog, {
      inputs: { open: true, disablePortal: true },
    });
    let exited = 0;
    rendered.instance.transitionExited.subscribe(() => exited++);
    await rendered.setInput('open', false);
    await vi.waitFor(() => expect(exited).toBe(1));
  });
});
