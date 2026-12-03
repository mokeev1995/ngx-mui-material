import { ChangeDetectionStrategy, Component } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiBox } from './box';

describeWrapperContract({
  wrapper: MuiBox,
  root: '.MuiBox-root',
  inputs: {
    className: ['first', 'second'],
    sx: [{ p: 1 }, { p: 2 }],
  },
  content: 'Content',
});

@Component({
  imports: [MuiBox],
  template: `<mui-box component="section" [sx]="{ p: 2 }"><b>Inside</b></mui-box>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Section {}

describe('MuiBox', () => {
  it('renders as the element named by component and keeps the projected content', async () => {
    const { el } = await renderHost(Section);
    const root = el.querySelector('.MuiBox-root');
    expect(root?.tagName).toBe('SECTION');
    expect(root?.querySelector('b')?.textContent).toBe('Inside');
  });
});
