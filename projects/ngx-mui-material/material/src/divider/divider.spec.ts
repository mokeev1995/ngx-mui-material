import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiDivider } from './divider';

describeWrapperContract({
  wrapper: MuiDivider,
  root: '.MuiDivider-root',
  inputs: {
    variant: ['fullWidth', 'inset'],
    flexItem: [false, true],
    absolute: [false, true],
  },
});

describe('MuiDivider', () => {
  it('renders projected text in the middle of the line', async () => {
    const { host } = await renderWrapper(MuiDivider, { content: 'OR' });
    const divider = host.querySelector('.MuiDivider-root') as HTMLElement;
    expect(divider.classList).toContain('MuiDivider-withChildren');
    expect(divider.querySelector('.MuiDivider-wrapper')?.textContent).toBe('OR');
  });
});
