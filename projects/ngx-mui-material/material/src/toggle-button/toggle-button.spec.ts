import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { flush } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiToggleButton } from './toggle-button';

describeWrapperContract({
  wrapper: MuiToggleButton,
  root: '.MuiToggleButton-root',
  required: { value: 'bold' },
  inputs: {
    selected: [false, true],
    value: ['bold', 'italic'],
    size: ['small', 'large'],
    color: ['standard', 'primary'],
  },
  outputs: { changed: (root) => root.click() },
  content: 'B',
});

@Component({
  imports: [MuiToggleButton],
  template: `
    <mui-toggle-button
      value="check"
      aria-label="Check"
      [selected]="selected()"
      (changed)="changes.push($event); selected.set(!selected())"
      >✓</mui-toggle-button
    >
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Standalone {
  readonly selected = signal(false);
  readonly changes: unknown[] = [];
}

describe('MuiToggleButton', () => {
  it('works on its own: (changed) emits its value and [selected] sets aria-pressed', async () => {
    const { el, host } = await renderHost(Standalone);
    const button = el.querySelector('.MuiToggleButton-root') as HTMLElement;
    expect(button.getAttribute('aria-pressed')).toBe('false');

    button.click();
    await flush();

    expect(host.changes).toEqual(['check']);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.classList).toContain('Mui-selected');
  });
});
