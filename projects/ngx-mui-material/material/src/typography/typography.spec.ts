import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiTypography } from './typography';

describeWrapperContract({
  wrapper: MuiTypography,
  root: '.MuiTypography-root',
  inputs: {
    color: ['primary', 'error'],
    align: ['left', 'center'],
    gutterBottom: [false, true],
    noWrap: [false, true],
  },
  content: 'Content',
});

describe('MuiTypography', () => {
  it('maps the variant to a semantic element', async () => {
    const { host } = await renderWrapper(MuiTypography, {
      inputs: { variant: 'h3' },
      content: 'Title',
    });
    expect(host.querySelector('h3.MuiTypography-h3')?.textContent).toBe('Title');
  });

  it('renders another element with component', async () => {
    const { host } = await renderWrapper(MuiTypography, {
      inputs: { variant: 'h6', component: 'h2' },
      content: 'Title',
    });
    expect(host.querySelector('h2.MuiTypography-h6')).not.toBeNull();
  });
});
