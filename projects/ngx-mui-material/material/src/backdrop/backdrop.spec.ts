import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiBackdrop } from './backdrop';

describeWrapperContract({
  wrapper: MuiBackdrop,
  root: '.MuiBackdrop-root',
  required: { open: true },
  inputs: { invisible: [false, true], transitionDuration: [0, 100] },
  content: 'Loading',
});

describe('MuiBackdrop', () => {
  it('is hidden while closed', async () => {
    const { host } = await renderWrapper(MuiBackdrop, { inputs: { open: false } });
    expect(host.querySelector<HTMLElement>('.MuiBackdrop-root')?.style.visibility).toBe('hidden');
  });

  it('shows its content over the page when open', async () => {
    const { host } = await renderWrapper(MuiBackdrop, { inputs: { open: true }, content: 'Wait' });
    expect(host.querySelector('.MuiBackdrop-root')?.textContent).toBe('Wait');
  });
});
