import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiButton } from './button';

describeWrapperContract({
  wrapper: MuiButton,
  root: '.MuiButton-root',
  inputs: {
    variant: ['text', 'contained'],
    color: ['primary', 'secondary'],
    size: ['small', 'large'],
    disabled: [false, true],
  },
  content: 'Content',
});

@Component({
  imports: [MuiButton, ReactSlot],
  template: `
    <mui-button id="icons">
      <ng-template reactSlot="startIcon"><i class="start">S</i></ng-template>
      <ng-template reactSlot="endIcon"><i class="end">E</i></ng-template>
      Send
    </mui-button>
    <mui-button id="loading" [loading]="true" loadingPosition="start">Save</mui-button>
    <mui-button id="link" href="/docs">Docs</mui-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('MuiButton', () => {
  it('renders startIcon and endIcon templates in their MUI slots', async () => {
    const { el } = await renderHost(Host);
    const button = el.querySelector('#icons') as HTMLElement;
    expect(button.querySelector('.MuiButton-startIcon .start')?.textContent).toBe('S');
    expect(button.querySelector('.MuiButton-endIcon .end')?.textContent).toBe('E');
    expect(button.textContent).toContain('Send');
  });

  it('shows a loading indicator and disables the button while loading', async () => {
    const { el } = await renderHost(Host);
    const button = el.querySelector('#loading') as HTMLButtonElement;
    expect(button.querySelector('.MuiButton-loadingIndicator')).not.toBeNull();
    expect(button.disabled).toBe(true);
  });

  it('renders a link when href is set', async () => {
    const { el } = await renderHost(Host);
    const link = el.querySelector('#link') as HTMLElement;
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('/docs');
  });
});
