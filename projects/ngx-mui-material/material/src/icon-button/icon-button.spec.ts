import { ChangeDetectionStrategy, Component } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiIconButton } from './icon-button';

describeWrapperContract({
  wrapper: MuiIconButton,
  root: '.MuiIconButton-root',
  inputs: {
    color: ['default', 'primary'],
    size: ['small', 'large'],
    edge: ['start', 'end'],
  },
  content: '×',
});

@Component({
  imports: [MuiIconButton],
  template: `
    <mui-icon-button id="delete" aria-label="Delete"
      ><svg data-icon="delete"></svg
    ></mui-icon-button>
    <mui-icon-button id="busy" aria-label="Saving" [loading]="true"><svg></svg></mui-icon-button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('MuiIconButton', () => {
  it('has an accessible name from aria-label and renders the icon', async () => {
    const { el } = await renderHost(Host);
    const button = el.querySelector('#delete') as HTMLButtonElement;
    expect(button.tagName).toBe('BUTTON');
    expect(button.getAttribute('aria-label')).toBe('Delete');
    expect(button.querySelector('[data-icon="delete"]')).not.toBeNull();
  });

  it('shows a loading indicator and disables the button while loading', async () => {
    const { el } = await renderHost(Host);
    const button = el.querySelector('#busy') as HTMLButtonElement;
    expect(button.querySelector('.MuiIconButton-loadingIndicator')).not.toBeNull();
    expect(button.disabled).toBe(true);
  });
});
