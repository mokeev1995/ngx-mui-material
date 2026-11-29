import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { flush } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiButton } from '../button/button';
import { MuiButtonGroup } from './button-group';

describeWrapperContract({
  wrapper: MuiButtonGroup,
  root: '.MuiButtonGroup-root',
  inputs: {
    variant: ['outlined', 'contained'],
    orientation: ['horizontal', 'vertical'],
    size: ['small', 'large'],
  },
  content: 'Content',
});

@Component({
  imports: [MuiButtonGroup, MuiButton],
  template: `
    <mui-button-group variant="contained" size="small" aria-label="Actions">
      @for (label of labels(); track label) {
        <mui-button [id]="label" (click)="clicked.push(label)">{{ label }}</mui-button>
      }
    </mui-button-group>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly labels = signal(['one', 'two', 'three']);
  readonly clicked: string[] = [];
}

@Component({
  selector: 'test-save-button',
  imports: [MuiButton],
  template: '<mui-button>save</mui-button>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SaveButton {}

@Component({
  imports: [MuiButtonGroup, MuiButton, SaveButton],
  template: `
    <mui-button-group>
      <mui-button>first</mui-button>
      <test-save-button />
      <mui-button>last</mui-button>
    </mui-button-group>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Nested {}

const positions = (el: HTMLElement) =>
  [...el.querySelectorAll('.MuiButton-root')].map((button) =>
    ['first', 'middle', 'last'].find((p) => button.classList.contains(`MuiButtonGroup-${p}Button`)),
  );

describe('MuiButtonGroup', () => {
  it('passes variant and size to the nested buttons through MUI context', async () => {
    const { el } = await renderHost(Host);
    const buttons = [...el.querySelectorAll('.MuiButton-root')];
    expect(buttons).toHaveLength(3);
    for (const button of buttons) {
      expect(button.classList).toContain('MuiButton-contained');
      expect(button.classList).toContain('MuiButton-sizeSmall');
      expect(button.classList).toContain('MuiButtonGroup-grouped');
    }
  });

  it('gives the nested buttons their first / middle / last position, following @for', async () => {
    const { el, host, fixture } = await renderHost(Host);
    expect(positions(el)).toEqual(['first', 'middle', 'last']);

    host.labels.set(['one', 'three']);
    fixture.detectChanges();
    await flush();
    expect(positions(el)).toEqual(['first', 'last']);

    host.labels.set(['zero', 'one', 'three']);
    fixture.detectChanges();
    await flush();
    await flush();
    expect(positions(el)).toEqual(['first', 'middle', 'last']);
    expect(el.querySelector('.MuiButtonGroup-firstButton')?.textContent).toBe('zero');
  });

  it('counts buttons inside other components, in DOM order', async () => {
    const { el } = await renderHost(Nested);
    expect(positions(el)).toEqual(['first', 'middle', 'last']);
  });

  it('keeps (click) on each nested button', async () => {
    const { el, host } = await renderHost(Host);
    (el.querySelector('#two') as HTMLElement).click();
    expect(host.clicked).toEqual(['two']);
  });

  it('puts role="group" and the aria-label on the MUI root', async () => {
    const { el } = await renderHost(Host);
    const group = el.querySelector('.MuiButtonGroup-root') as HTMLElement;
    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('aria-label')).toBe('Actions');
  });
});
