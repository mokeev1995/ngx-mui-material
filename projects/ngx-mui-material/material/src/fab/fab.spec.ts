import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiFab } from './fab';

describeWrapperContract({
  wrapper: MuiFab,
  root: '.MuiFab-root',
  inputs: {
    variant: ['circular', 'extended'],
    color: ['default', 'primary'],
    size: ['small', 'large'],
    disabled: [false, true],
  },
  content: '+',
});

describe('MuiFab', () => {
  it('renders an extended button with its label', async () => {
    const { host } = await renderWrapper(MuiFab, {
      inputs: { variant: 'extended', color: 'secondary' },
      content: 'Navigate',
    });
    const fab = host.querySelector('.MuiFab-root') as HTMLElement;
    expect(fab.classList).toContain('MuiFab-extended');
    expect(fab.classList).toContain('MuiFab-secondary');
    expect(fab.textContent).toBe('Navigate');
  });
});
