import { ChangeDetectionStrategy, Component } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiContainer } from './container';

describeWrapperContract({
  wrapper: MuiContainer,
  root: '.MuiContainer-root',
  inputs: {
    maxWidth: ['sm', 'lg'],
    fixed: [true, false],
    disableGutters: [true, false],
  },
  content: 'Content',
});

@Component({
  imports: [MuiContainer],
  template: `<mui-container maxWidth="sm" [disableGutters]="true">Text</mui-container>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Narrow {}

describe('MuiContainer', () => {
  it('marks the maximum width and the gutters with MUI classes', async () => {
    const { el } = await renderHost(Narrow);
    const root = el.querySelector('.MuiContainer-root');
    expect(root?.classList.contains('MuiContainer-maxWidthSm')).toBe(true);
    expect(root?.classList.contains('MuiContainer-disableGutters')).toBe(true);
  });
});
